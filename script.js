// Menu mobile toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    
    // Previne scroll quando menu está aberto
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = 'auto';
    });
});

// Configurar data mínima no campo de data (amanhã)
const dataInput = document.getElementById('data');
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
dataInput.min = tomorrowFormatted;
dataInput.value = tomorrowFormatted;

// Modal de Confirmação
const confirmationModal = document.getElementById('confirmationModal');
const modalClose = document.getElementById('modalClose');
const modalOk = document.getElementById('modalOk');
const modalPrint = document.getElementById('modalPrint');
const codigoAgendamento = document.getElementById('codigoAgendamento');

// Função para gerar código de agendamento aleatório
function gerarCodigoAgendamento() {
    const prefixo = 'ACC';
    const ano = new Date().getFullYear();
    const numero = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefixo}-${ano}-${numero}`;
}

// Form submission
const cadastroForm = document.getElementById('cadastroForm');

cadastroForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validação básica
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const veiculo = document.getElementById('veiculo').value.trim();
    const servico = document.getElementById('servico').value;
    
    // Validação de email simples
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if(!nome || !email || !telefone || !veiculo || !servico) {
        mostrarErro('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    if(!emailRegex.test(email)) {
        mostrarErro('Por favor, insira um endereço de e-mail válido.');
        return;
    }
    
    if(telefone.length < 10) {
        mostrarErro('Por favor, insira um número de telefone válido.');
        return;
    }
    
    // Gerar código de agendamento
    const novoCodigo = gerarCodigoAgendamento();
    codigoAgendamento.textContent = novoCodigo;
    
    // Mostrar modal de confirmação
    confirmationModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Limpar formulário
    cadastroForm.reset();
    
    // Restaurar data padrão
    dataInput.value = tomorrowFormatted;
    
    // Fechar menu mobile se estiver aberto
    if(navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Função para mostrar erro
function mostrarErro(mensagem) {
    // Criar elemento de erro se não existir
    let erroElement = document.querySelector('.error-message');
    if(!erroElement) {
        erroElement = document.createElement('div');
        erroElement.className = 'error-message';
        erroElement.style.cssText = `
            background-color: #f8d7da;
            color: #721c24;
            padding: 12px;
            border-radius: 4px;
            margin-bottom: 20px;
            border: 1px solid #f5c6cb;
            text-align: center;
            font-weight: 600;
        `;
        cadastroForm.prepend(erroElement);
    }
    
    erroElement.textContent = mensagem;
    
    // Remover erro após 5 segundos
    setTimeout(() => {
        if(erroElement.parentNode) {
            erroElement.remove();
        }
    }, 5000);
    
    // Scroll para o formulário
    window.scrollTo({
        top: cadastroForm.offsetTop - 100,
        behavior: 'smooth'
    });
}

// Fechar modal
function fecharModal() {
    confirmationModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', fecharModal);
modalOk.addEventListener('click', fecharModal);

// Fechar modal ao clicar fora
confirmationModal.addEventListener('click', function(e) {
    if(e.target === confirmationModal) {
        fecharModal();
    }
});

// Fechar modal com tecla ESC
document.addEventListener('keydown', function(e) {
    if(e.key === 'Escape' && confirmationModal.classList.contains('active')) {
        fecharModal();
    }
});

// Botão imprimir comprovante
modalPrint.addEventListener('click', function() {
    // Criar conteúdo para impressão
    const conteudoImpressao = `
        <html>
            <head>
                <title>Comprovante de Agendamento - Auto Car Center</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .logo { font-size: 24px; font-weight: bold; color: #1a3c8b; }
                    .logo span { color: #ff6b00; }
                    .comprovante-title { font-size: 20px; margin: 20px 0; text-align: center; }
                    .details { margin: 20px 0; }
                    .detail-item { display: flex; justify-content: space-between; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #ddd; }
                    .detail-label { font-weight: bold; }
                    .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #666; }
                    @media print {
                        body { padding: 0; margin: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="logo">Auto <span>Car Center</span></div>
                    <div>Comprovante de Agendamento</div>
                </div>
                
                <div class="comprovante-title">AGENDAMENTO CONFIRMADO</div>
                
                <div class="details">
                    <div class="detail-item">
                        <span class="detail-label">Código do Agendamento:</span>
                        <span>${codigoAgendamento.textContent}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Data do Agendamento:</span>
                        <span>${new Date().toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status:</span>
                        <span>Confirmado</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Previsão de Contato:</span>
                        <span>1-2 horas úteis</span>
                    </div>
                </div>
                
                <div class="footer">
                    <p>Auto Car Center - Rua das Oficinas, 123 - Centro</p>
                    <p>Telefone: (11) 3456-7890 | E-mail: contato@autocarcenter.com</p>
                    <p>Este comprovante foi gerado automaticamente em ${new Date().toLocaleString('pt-BR')}</p>
                </div>
                
                <div class="no-print" style="margin-top: 30px; text-align: center;">
                    <button onclick="window.print()" style="padding: 10px 20px; background-color: #1a3c8b; color: white; border: none; border-radius: 4px; cursor: pointer;">Imprimir</button>
                    <button onclick="window.close()" style="padding: 10px 20px; background-color: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer; margin-left: 10px;">Fechar</button>
                </div>
            </body>
        </html>
    `;
    
    // Abrir nova janela para impressão
    const janelaImpressao = window.open('', '_blank', 'width=800,height=600');
    janelaImpressao.document.write(conteudoImpressao);
    janelaImpressao.document.close();
    janelaImpressao.focus();
});

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            e.preventDefault();
            
            // Fechar menu mobile se estiver aberto
            if(navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = 'auto';
            }
            
            // Scroll para o elemento
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Fechar menu ao redimensionar a janela se for maior que mobile
window.addEventListener('resize', function() {
    if(window.innerWidth > 768 && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = 'auto';
    }
});

// Adicionar classe ao header quando scrollar
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if(window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
    }
});