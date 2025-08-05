import React from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

const ModalContent = styled(motion.div)`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Icon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #fff3cd;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #856404;
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const ModalTitle = styled.h3`
  color: #4D4E53;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
`;

const ModalBody = styled.div`
  margin-bottom: 2rem;
`;

const ModalText = styled.p`
  color: #4D4E53;
  font-size: 16px;
  line-height: 1.6;
  margin: 0;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  
  &.primary {
    background: #cc092f;
    color: white;
    
    &:hover {
      background: #a00826;
    }
  }
  
  &.secondary {
    background: transparent;
    color: #4D4E53;
    border: 1px solid #d2d4da;
    
    &:hover {
      background: #f7f7f7;
    }
  }
`;

const NotificationModal = ({ isOpen, onClose, onNewClient }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <ModalOverlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <ModalContent
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHeader>
              <Icon>
                <AlertTriangle />
              </Icon>
              <ModalTitle>Cliente não encontrado</ModalTitle>
            </ModalHeader>
            
            <ModalBody>
              <ModalText>
                O cliente informado não foi encontrado em nossa base de dados. 
                Para continuar com a venda, é necessário realizar o cadastro do cliente.
              </ModalText>
            </ModalBody>
            
            <ButtonGroup>
              <Button className="secondary" onClick={onClose}>
                Cancelar
              </Button>
              <Button className="primary" onClick={onNewClient}>
                Cadastrar Novo Cliente
              </Button>
            </ButtonGroup>
          </ModalContent>
        </ModalOverlay>
      )}
    </AnimatePresence>
  );
};

export default NotificationModal; 