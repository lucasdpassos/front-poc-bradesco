import jsPDF from 'jspdf';

/**
 * Gera um PDF com os dados da proposta de capitalização
 * @param {Object} saleData - Dados da venda contendo informações do cliente e produto
 * @returns {Promise<void>} - Executa o download do PDF
 */
export const generateProposalPDF = async (saleData) => {
  try {
    // Criar nova instância do jsPDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Configurações de página
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - (margin * 2);
    
    // Cores Bradesco
    const bradescoRed = '#CC092F';
    const bradescoBlue = '#0E81ED';
    const darkGray = '#4D4E53';
    const lightGray = '#666666';
    
    // Header com logo do Bradesco (lado esquerdo) - aumentando 5% da largura anterior
    try {
      // Tentar carregar o logo do Bradesco
      const logoImg = await loadImageAsBase64('/assets/img/bslogo-black.svg');
      pdf.addImage(logoImg, 'PNG', margin, 15, 36, 15); // Aumentado de 34 para 36 (5% maior)
    } catch (error) {
      console.warn('Não foi possível carregar o logo do Bradesco, usando texto:', error);
      // Fallback - texto do Bradesco
      pdf.setFontSize(18);
      pdf.setTextColor(bradescoRed);
      pdf.text('BRADESCO SEGUROS', margin, 30);
    }
    
    // Logo da capitalização (lado direito do cabeçalho) - diminuindo mais 20% da largura atual
    try {
      // Tentar carregar o logo da capitalização
      const capImg = await loadImageAsBase64('/assets/img/logoCap.png');
      pdf.addImage(capImg, 'PNG', pageWidth - margin - 20, 15, 17, 15); // Reduzido de 21 para 17 (20% menor)
    } catch (error) {
      console.warn('Não foi possível carregar logo da capitalização, usando texto:', error);
      pdf.setFontSize(12);
      pdf.setTextColor(bradescoRed);
      pdf.text('CAPITALIZAÇÃO', pageWidth - margin - 40, 30);
    }
    
    // Título principal
    pdf.setFontSize(24);
    pdf.setTextColor(darkGray);
    pdf.text('PROPOSTA DE CAPITALIZAÇÃO', margin, 50);
    
    // Linha separadora
    pdf.setDrawColor(bradescoRed);
    pdf.setLineWidth(0.5);
    pdf.line(margin, 55, pageWidth - margin, 55);
    
    let yPosition = 70;
    
    // Seção: Dados do Cliente
    pdf.setFontSize(16);
    pdf.setTextColor(bradescoRed);
    pdf.text('DADOS DO CLIENTE', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(12);
    pdf.setTextColor(darkGray);
    
    // Nome do cliente
    const clientName = saleData.clientData?.nome || 'Jose da Silva';
    pdf.text(`Nome: ${clientName}`, margin, yPosition);
    yPosition += 8;
    
    // CPF (se disponível)
    if (saleData.clientData?.cpf) {
      pdf.text(`CPF: ${saleData.clientData.cpf}`, margin, yPosition);
      yPosition += 8;
    }
    
    // Email (se disponível)
    if (saleData.clientData?.email) {
      pdf.text(`E-mail: ${saleData.clientData.email}`, margin, yPosition);
      yPosition += 8;
    }
    
    // Telefone (se disponível)
    if (saleData.clientData?.telefone) {
      pdf.text(`Telefone: ${saleData.clientData.telefone}`, margin, yPosition);
      yPosition += 8;
    }
    
    yPosition += 10;
    
    // Seção: Dados do Produto (com logo do Sorte ao lado)
    pdf.setFontSize(16);
    pdf.setTextColor(bradescoRed);
    pdf.text('DADOS DO PRODUTO', margin, yPosition);
    
    // Logo do produto Sorte (ao lado do título "DADOS DO PRODUTO")
    try {
      const sorteImg = await loadImageAsBase64('/assets/img/logoSorte.png');
      const logoWidth = 35;
      const logoHeight = 18;
      const logoX = margin + 140; // Posicionar ao lado do texto "DADOS DO PRODUTO"
      pdf.addImage(sorteImg, 'PNG', logoX, yPosition - 12, logoWidth, logoHeight);
    } catch (error) {
      console.warn('Não foi possível carregar logo do produto Sorte:', error);
    }
    
    yPosition += 10;
    
    pdf.setFontSize(12);
    pdf.setTextColor(darkGray);
    
    // Nome do produto
    const productName = saleData.product?.name || 'AMIZADE DA SORTE';
    pdf.text(`Produto: ${productName}`, margin, yPosition);
    yPosition += 8;
    
    // Quantidade
    const quantity = saleData.quantity || 1;
    pdf.text(`Quantidade de títulos: ${quantity}`, margin, yPosition);
    yPosition += 8;
    
    // Valor unitário
    const unitValue = saleData.product?.valor || 'R$ 50,00';
    pdf.text(`Valor unitário: ${unitValue}`, margin, yPosition);
    yPosition += 8;
    
    // Valor total
    const totalValue = saleData.totalValue || unitValue;
    pdf.text(`Valor total: ${totalValue}`, margin, yPosition);
    yPosition += 8;
    
    // Duração
    const duration = saleData.product?.duracao || '2 meses';
    pdf.text(`Duração: ${duration}`, margin, yPosition);
    yPosition += 8;
    
    // Prêmio máximo
    const maxPrize = saleData.product?.premioMaximo || 'R$ 133.300,00';
    pdf.text(`Prêmio máximo: ${maxPrize}`, margin, yPosition);
    yPosition += 15;
    
    // Seção: Dados da Venda
    pdf.setFontSize(16);
    pdf.setTextColor(bradescoRed);
    pdf.text('DADOS DA VENDA', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(12);
    pdf.setTextColor(darkGray);
    
    // Forma de pagamento
    pdf.text('Forma de pagamento: PIX', margin, yPosition);
    yPosition += 8;
    
    // Data do pagamento
    const paymentDate = new Date().toLocaleDateString('pt-BR');
    pdf.text(`Data do pagamento: ${paymentDate}`, margin, yPosition);
    yPosition += 8;
    
    // Instituição beneficiada
    pdf.text('Instituição beneficiada: FUCYMTY JOLUPKIYR', margin, yPosition);
    yPosition += 8;
    
    // CNPJ da instituição
    pdf.text('CNPJ da instituição: 27.456.026/0001-03', margin, yPosition);
    yPosition += 15;
    
    // Seção: Informações Adicionais
    pdf.setFontSize(16);
    pdf.setTextColor(bradescoRed);
    pdf.text('INFORMAÇÕES IMPORTANTES', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(10);
    pdf.setTextColor(lightGray);
    
    const infoText = [
      '• Este título de capitalização é um produto de acumulação de capital com sorteios.',
      '• Ao adquirir este produto, você estará apoiando a instituição FUCYMTY JOLUPKIYR.',
      '• Os sorteios seguem regulamentação da SUSEP.',
      '• Consulte o regulamento completo para mais detalhes sobre prazos e condições.',
      '• Em caso de dúvidas, entre em contato com nosso atendimento.'
    ];
    
    infoText.forEach(text => {
      const lines = pdf.splitTextToSize(text, contentWidth);
      lines.forEach(line => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 30;
        }
        pdf.text(line, margin, yPosition);
        yPosition += 5;
      });
      yPosition += 3;
    });
    
    // Rodapé
    pdf.setFontSize(8);
    pdf.setTextColor(lightGray);
    const footerY = pageHeight - 15;
    pdf.text('Bradesco Capitalização S.A. - CNPJ: 33.010.851/0001-74', margin, footerY);
    pdf.text(`Documento gerado em ${new Date().toLocaleString('pt-BR')}`, margin, footerY + 5);
    

    
    // Fazer download do PDF
    const fileName = `proposta_capitalizacao_${clientName.replace(/\s+/g, '_')}_${Date.now()}.pdf`;
    pdf.save(fileName);
    
    console.log('PDF gerado com sucesso:', fileName);
    
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    throw new Error('Não foi possível gerar o PDF. Tente novamente.');
  }
};

/**
 * Carrega uma imagem e converte para base64 para uso no PDF
 * @param {string} imagePath - Caminho para a imagem
 * @returns {Promise<string>} - String base64 da imagem
 */
export const loadImageAsBase64 = async (imagePath) => {
  return new Promise((resolve, reject) => {
    // Para SVGs, tentamos uma abordagem diferente
    if (imagePath.toLowerCase().endsWith('.svg')) {
      fetch(imagePath)
        .then(response => response.text())
        .then(svgText => {
          // Criar um blob do SVG
          const blob = new Blob([svgText], { type: 'image/svg+xml' });
          const url = URL.createObjectURL(blob);
          
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // Definir tamanho padrão para SVGs
            canvas.width = 200;
            canvas.height = 100;
            
            // Fundo branco para o SVG
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            try {
              const dataURL = canvas.toDataURL('image/png');
              URL.revokeObjectURL(url);
              resolve(dataURL);
            } catch (error) {
              URL.revokeObjectURL(url);
              reject(error);
            }
          };
          
          img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error(`Não foi possível carregar o SVG: ${imagePath}`));
          };
          
          img.src = url;
        })
        .catch(reject);
    } else {
      // Para imagens normais (PNG, JPG, etc.)
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        try {
          const dataURL = canvas.toDataURL('image/png');
          resolve(dataURL);
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => {
        reject(new Error(`Não foi possível carregar a imagem: ${imagePath}`));
      };
      
      img.src = imagePath;
    }
  });
};