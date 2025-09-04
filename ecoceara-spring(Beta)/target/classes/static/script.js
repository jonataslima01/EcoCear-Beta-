// Variáveis globais
let userPoints = 0;
let currentChallenge = null;
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizScore = 0;

// Inicialização quando a página carrega
document.addEventListener("DOMContentLoaded", function() {
    initializeApp();
    animateStats();
    setupEventListeners();
    setupEducationModals(); // Nova função para configurar os modais de educação
    initializeCharts(); // Nova função para inicializar os gráficos
});

// Inicialização da aplicação
function initializeApp() {
    // Carregar dados do usuário do localStorage
    loadUserData();
    
    // Configurar navegação suave
    setupSmoothScrolling();
    
    // Configurar menu mobile
    setupMobileMenu();
    
    // Inicializar quiz
    initializeQuiz();
    
    // Configurar chatbot
    setupChatbot();
}

// Configurar navegação suave
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}

// Configurar menu mobile
function setupMobileMenu() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function() {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
}

// Animar estatísticas
function animateStats() {
    const statNumbers = document.querySelectorAll(".stat-number");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute("data-target"));
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

// Animar números
function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 30);
}

// Configurar event listeners
function setupEventListeners() {
    // Scroll para seções
    window.scrollToSection = function(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
}

// === FUNCIONALIDADES DO QUIZ ===

// Inicializar quiz
function initializeQuiz() {
    quizQuestions = [
        {
            question: "Qual é a cor correta da lixeira para papel?",
            options: ["Azul", "Verde", "Amarelo", "Vermelho"],
            correct: 0,
            explanation: "A lixeira azul é destinada ao papel e papelão."
        },
        {
            question: "Quanto tempo leva para uma garrafa PET se degradar na natureza?",
            options: ["10 anos", "50 anos", "100 anos", "Mais de 400 anos"],
            correct: 3,
            explanation: "Uma garrafa PET pode levar mais de 400 anos para se degradar completamente."
        },
        {
            question: "Qual dessas práticas NÃO é considerada consumo consciente?",
            options: ["Reutilizar embalagens", "Comprar apenas o necessário", "Escolher produtos com menos embalagem", "Trocar produtos funcionais por novos"],
            correct: 3,
            explanation: "Trocar produtos que ainda funcionam por novos gera desperdício desnecessário."
        },
        {
            question: "No Ceará, onde devemos descartar óleo de cozinha usado?",
            options: ["Na pia", "No lixo comum", "Em pontos de coleta específicos", "No vaso sanitário"],
            correct: 2,
            explanation: "O óleo deve ser levado a pontos de coleta específicos para reciclagem adequada."
        },
        {
            question: "Qual é a principal vantagem da energia solar no Ceará?",
            options: ["É mais barata", "Temos muito sol durante o ano", "Não precisa de manutenção", "É mais bonita"],
            correct: 1,
            explanation: "O Ceará tem uma das maiores incidências solares do Brasil, tornando a energia solar muito eficiente."
        },
        {
            question: "Quantos litros de água são necessários para produzir 1kg de carne bovina?",
            options: ["100 litros", "500 litros", "1.000 litros", "15.000 litros"],
            correct: 3,
            explanation: "São necessários aproximadamente 15.000 litros de água para produzir 1kg de carne bovina."
        },
        {
            question: "Qual dessas ações economiza mais água no dia a dia?",
            options: ["Fechar a torneira ao escovar os dentes", "Tomar banhos mais rápidos", "Consertar vazamentos", "Usar a máquina de lavar cheia"],
            correct: 2,
            explanation: "Consertar vazamentos pode economizar centenas de litros por dia."
        },
        {
            question: "O que significa o termo '3 Rs' da sustentabilidade?",
            options: ["Reciclar, Reutilizar, Reduzir", "Reduzir, Reutilizar, Reciclar", "Renovar, Reciclar, Reutilizar", "Reduzir, Renovar, Reciclar"],
            correct: 1,
            explanation: "Os 3 Rs são: Reduzir (o consumo), Reutilizar (dar nova função) e Reciclar (transformar em novo produto)."
        },
        {
            question: "Qual é o tempo de decomposição de uma lata de alumínio?",
            options: ["1 ano", "10 anos", "100 anos", "200-500 anos"],
            correct: 3,
            explanation: "Uma lata de alumínio pode levar de 200 a 500 anos para se decompor na natureza."
        },
        {
            question: "No contexto do Ceará, qual é uma das principais preocupações ambientais?",
            options: ["Poluição do ar", "Escassez de água", "Desmatamento urbano", "Poluição sonora"],
            correct: 1,
            explanation: "A escassez de água é uma das principais preocupações ambientais do Ceará, especialmente durante os períodos de seca."
        },
        {
            question: "Qual o impacto ambiental de descartar pilhas e baterias no lixo comum?",
            options: ["Contaminação do solo e da água por metais pesados", "Aumento do volume de lixo", "Atração de pragas", "Nenhum impacto significativo"],
            correct: 0,
            explanation: "Pilhas e baterias contêm metais pesados que podem contaminar o solo e a água se descartadas incorretamente."
        },
        {
            question: "O que é obsolescência programada?",
            options: ["Aumento da vida útil de produtos", "Fabricação de produtos para durar pouco tempo", "Reciclagem de produtos eletrônicos", "Consumo consciente de tecnologia"],
            correct: 1,
            explanation: "Obsolescência programada é a prática de fabricar produtos com vida útil limitada para incentivar o consumo de novos itens."
        },
        {
            question: "Qual a importância de consumir produtos da estação?",
            options: ["São mais caros", "São menos nutritivos", "Reduzem o uso de agrotóxicos e o transporte", "Não há diferença"],
            correct: 2,
            explanation: "Consumir produtos da estação reduz a necessidade de agrotóxicos e o transporte, diminuindo a pegada de carbono."
        },
        {
            question: "No Ceará, qual tipo de energia renovável tem maior potencial de crescimento?",
            options: ["Hidrelétrica", "Eólica", "Biomassa", "Geotérmica"],
            correct: 1,
            explanation: "O Ceará possui um grande potencial para energia eólica, com ventos constantes e fortes."
        },
        {
            question: "Qual a melhor forma de descartar medicamentos vencidos?",
            options: ["No lixo comum", "No vaso sanitário", "Em farmácias ou postos de saúde com coleta específica", "Na pia"],
            correct: 2,
            explanation: "Medicamentos vencidos devem ser descartados em locais específicos, como farmácias, para evitar contaminação ambiental."
        }
    ];
}

// Iniciar quiz
function startQuiz() {
    currentQuestionIndex = 0;
    quizScore = 0;
    
    // Embaralhar perguntas
    quizQuestions = shuffleArray(quizQuestions);
    
    // Selecionar apenas 10 perguntas
    quizQuestions = quizQuestions.slice(0, 10);
    
    showQuizModal();
    displayQuestion();
}

// Mostrar modal do quiz
function showQuizModal() {
    const modal = createModal("quiz-modal", "Quiz Ecológico");
    const content = `
        <div class="quiz-container">
            <div class="quiz-header">
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" id="quizProgress" style="width: 0%"></div>
                    </div>
                    <span id="questionCounter">1 de 10</span>
                </div>
                <div class="quiz-score">
                    <i class="fas fa-star"></i>
                    <span id="currentScore">0</span> pontos
                </div>
            </div>
            <div class="quiz-content">
                <h3 id="questionText"></h3>
                <div class="quiz-options" id="quizOptions"></div>
                <div class="quiz-explanation" id="quizExplanation" style="display: none;"></div>
            </div>
            <div class="quiz-actions">
                <button class="btn btn-primary" id="nextQuestion" onclick="nextQuestion()" style="display: none;">
                    Próxima Pergunta
                </button>
                <button class="btn btn-accent" id="finishQuiz" onclick="finishQuiz()" style="display: none;">
                    Finalizar Quiz
                </button>
            </div>
        </div>
    `;
    
    modal.querySelector(".modal-body").innerHTML = content;
    document.body.appendChild(modal);
}

// Exibir pergunta atual
function displayQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    document.getElementById("questionText").textContent = question.question;
    document.getElementById("questionCounter").textContent = `${currentQuestionIndex + 1} de ${quizQuestions.length}`;
    
    const optionsContainer = document.getElementById("quizOptions");
    optionsContainer.innerHTML = "";
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement("div");
        optionElement.className = "quiz-option";
        optionElement.innerHTML = `
            <input type="radio" name="quizOption" value="${index}" id="option${index}">
            <label for="option${index}">${option}</label>
        `;
        optionElement.addEventListener("click", () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Atualizar barra de progresso
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById("quizProgress").style.width = `${progress}%`;
    
    // Esconder elementos de resposta
    document.getElementById("quizExplanation").style.display = "none";
    document.getElementById("nextQuestion").style.display = "none";
    document.getElementById("finishQuiz").style.display = "none";
}

// Selecionar opção
function selectOption(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll(".quiz-option");
    
    // Desabilitar todas as opções
    options.forEach((option, index) => {
        option.classList.remove("selected", "correct", "incorrect");
        if (index === question.correct) {
            option.classList.add("correct");
        } else if (index === selectedIndex && index !== question.correct) {
            option.classList.add("incorrect");
        }
        option.style.pointerEvents = "none";
    });
    
    // Marcar opção selecionada
    options[selectedIndex].classList.add("selected");
    
    // Verificar resposta
    if (selectedIndex === question.correct) {
        quizScore += 10;
        document.getElementById("currentScore").textContent = quizScore;
    }
    
    // Mostrar explicação
    const explanation = document.getElementById("quizExplanation");
    explanation.innerHTML = `<p><strong>Explicação:</strong> ${question.explanation}</p>`;
    explanation.style.display = "block";
    
    // Mostrar botão de próxima pergunta ou finalizar
    if (currentQuestionIndex < quizQuestions.length - 1) {
        document.getElementById("nextQuestion").style.display = "inline-block";
    } else {
        document.getElementById("finishQuiz").style.display = "inline-block";
    }
}

// Próxima pergunta
function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

// Finalizar quiz
function finishQuiz() {
    const modal = document.getElementById("quiz-modal");
    const finalScore = quizScore;
    const percentage = (finalScore / (quizQuestions.length * 10)) * 100;
    
    let message = "";
    let badge = "";
    
    if (percentage >= 80) {
        message = "Excelente! Você é um verdadeiro eco-expert!";
        badge = "🏆 Eco-Expert";
    } else if (percentage >= 60) {
        message = "Muito bem! Você tem bons conhecimentos sobre sustentabilidade!";
        badge = "🥈 Eco-Consciente";
    } else if (percentage >= 40) {
        message = "Bom trabalho! Continue aprendendo sobre consumo consciente!";
        badge = "🥉 Eco-Aprendiz";
    } else {
        message = "Continue estudando! Há muito para aprender sobre sustentabilidade!";
        badge = "📚 Eco-Iniciante";
    }
    
    modal.querySelector(".modal-body").innerHTML = `
        <div class="quiz-result">
            <div class="result-badge">
                <div class="badge-icon">${badge.split(" ")[0]}</div>
                <h3>${badge.split(" ")[1]}</h3>
            </div>
            <div class="result-score">
                <h2>${finalScore} pontos</h2>
                <p>${percentage.toFixed(0)}% de acerto</p>
            </div>
            <p class="result-message">${message}</p>
            <div class="result-actions">
                <button class="btn btn-primary" onclick="startQuiz()">Jogar Novamente</button>
                <button class="btn btn-secondary" onclick="closeModal('quiz-modal')">Fechar</button>
            </div>
        </div>
    `;
    
    // Adicionar pontos ao usuário
    addPoints(finalScore);
}

// === CHATBOT ===

// Configurar chatbot
function setupChatbot() {
    const messageInput = document.getElementById("messageInput");
    if (messageInput) {
        messageInput.addEventListener("keypress", handleKeyPress);
    }
}

// Lidar com tecla pressionada no input do chatbot
function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

// Enviar mensagem para o chatbot
function sendMessage() {
    const messageInput = document.getElementById("messageInput");
    const message = messageInput.value.trim();
    
    if (message) {
        // Adicionar mensagem do usuário
        addUserMessage(message);
        
        // Limpar input
        messageInput.value = "";
        
        // Processar mensagem e responder
        processMessage(message);
    }
}

// Fazer pergunta pré-definida
function askQuestion(question) {
    const messageInput = document.getElementById("messageInput");
    messageInput.value = question;
    sendMessage();
}

// Adicionar mensagem do usuário ao chat
function addUserMessage(message) {
    const chatMessages = document.getElementById("chatMessages");
    const messageElement = document.createElement("div");
    messageElement.className = "message user-message";
    messageElement.innerHTML = `
        <div class="message-avatar"><i class="fas fa-user"></i></div>
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Adicionar mensagem do bot ao chat
function addBotMessage(message) {
    const chatMessages = document.getElementById("chatMessages");
    const messageElement = document.createElement("div");
    messageElement.className = "message bot-message";
    messageElement.innerHTML = `
        <div class="message-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Processar mensagem e gerar resposta
function processMessage(message) {
    // Simular tempo de processamento
    setTimeout(() => {
        const response = generateResponse(message);
        addBotMessage(response);
    }, 500);
}

// Gerar resposta com base na mensagem
function generateResponse(message) {
    message = message.toLowerCase();
    
    // Respostas para perguntas sobre descarte de óleo
    if (message.includes("óleo") && (message.includes("descartar") || message.includes("descarte"))) {
        return "Em Fortaleza, você pode descartar óleo de cozinha usado em diversos pontos de coleta, como supermercados Pão de Açúcar, lojas da Leroy Merlin, e postos Petrobras. Também há o programa de coleta da Ecofor. Nunca descarte óleo na pia ou no lixo comum, pois isso contamina a água e o solo.";
    }
    
    // Respostas para perguntas sobre economia de água
    if (message.includes("água") && (message.includes("economizar") || message.includes("economia"))) {
        return "Para economizar água no Ceará, você pode: tomar banhos mais curtos (5 minutos), fechar a torneira ao escovar os dentes, reutilizar a água da máquina de lavar para limpar calçadas, consertar vazamentos imediatamente, e usar baldes em vez de mangueiras para lavar carros. Cada gota é preciosa no nosso semiárido!";
    }
    
    // Respostas para perguntas sobre coleta seletiva
    if (message.includes("coleta seletiva") || (message.includes("ponto") && message.includes("coleta"))) {
        return "Em Fortaleza, existem diversos Ecopontos para coleta seletiva. Os principais ficam nos bairros: Cidade dos Funcionários, Edson Queiroz, Jangurussu, Messejana, Papicu, Pici, São João do Tauape e Vila Velha. Além disso, muitos condomínios e shoppings também oferecem pontos de coleta. Você pode consultar todos os endereços no site da Prefeitura de Fortaleza.";
    }
    
    // Respostas para perguntas sobre consumo consciente
    if (message.includes("consumo consciente") || message.includes("consumir") && message.includes("consciente")) {
        return "O consumo consciente envolve refletir antes de comprar, preferir produtos locais e sazonais, evitar embalagens desnecessárias, reutilizar itens sempre que possível, e descartar corretamente o que não serve mais. No Ceará, você pode apoiar artesãos locais e feiras agroecológicas, que têm menor impacto ambiental e fortalecem a economia local.";
    }
    
    // Resposta padrão
    return "Desculpe, não entendi sua pergunta. Pode reformular ou escolher uma das opções sugeridas?";
}

// === FUNÇÕES AUXILIARES ===

// Criar modal
function createModal(id, title) {
    // Remover modal existente com mesmo ID
    const existingModal = document.getElementById(id);
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.id = id;
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <span class="close-modal" onclick="closeModal('${id}')">&times;</span>
            </div>
            <div class="modal-body"></div>
        </div>
    `;
    
    return modal;
}

// Fechar modal
function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.remove();
    }
}

// Embaralhar array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Carregar dados do usuário
function loadUserData() {
    const userData = localStorage.getItem("ecoceara_user");
    if (userData) {
        const data = JSON.parse(userData);
        userPoints = data.points || 0;
        currentChallenge = data.challenge;
    }
}

// Salvar dados do usuário
function saveUserData() {
    const userData = {
        points: userPoints,
        challenge: currentChallenge
    };
    localStorage.setItem("ecoceara_user", JSON.stringify(userData));
}

// Adicionar pontos ao usuário
function addPoints(points) {
    userPoints += points;
    saveUserData();
}

// Participar de um desafio
function joinChallenge() {
    currentChallenge = {
        name: "3 dias sem descartáveis",
        days: 3,
        currentDay: 1,
        startDate: new Date().toISOString()
    };
    
    saveUserData();
    updateChallengeProgress();
    
    alert("Você se inscreveu no desafio! Evite usar descartáveis por 3 dias e ganhe pontos de sustentabilidade!");
}

// Atualizar progresso do desafio
function updateChallengeProgress() {
    if (currentChallenge) {
        const progressFill = document.querySelector(".challenge-progress .progress-fill");
        const progressText = document.querySelector(".challenge-progress span");
        
        if (progressFill && progressText) {
            const progress = (currentChallenge.currentDay / currentChallenge.days) * 100;
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `Dia ${currentChallenge.currentDay} de ${currentChallenge.days}`;
        }
    }
}

// Configurar modais de educação
function setupEducationModals() {
    // Configurar botões de "Saiba Mais" nos cards de educação
    const educationCards = document.querySelectorAll(".education-card");
    
    educationCards.forEach(card => {
        const button = card.querySelector(".btn");
        const cardId = card.id;
        
        if (button) {
            button.addEventListener("click", () => {
                showEducationModal(cardId);
            });
        }
    });
}

// Mostrar modal de educação
function showEducationModal(cardId) {
    let title = "";
    let content = "";
    
    switch (cardId) {
        case "descarte-correto":
            title = "Descarte Correto no Ceará";
            content = `
                <div class="education-modal-content">
                    <h3>Como descartar corretamente seus resíduos</h3>
                    <p>O descarte correto de resíduos é fundamental para a preservação do meio ambiente. No Ceará, existem diversas iniciativas para facilitar esse processo.</p>
                    
                    <h4>Cores das lixeiras para coleta seletiva:</h4>
                    <ul>
                        <li><strong style="color: #3498db;">Azul:</strong> Papel e papelão</li>
                        <li><strong style="color: #e74c3c;">Vermelho:</strong> Plástico</li>
                        <li><strong style="color: #2ecc71;">Verde:</strong> Vidro</li>
                        <li><strong style="color: #f1c40f;">Amarelo:</strong> Metal</li>
                        <li><strong style="color: #95a5a6;">Cinza:</strong> Resíduos não recicláveis</li>
                        <li><strong style="color: #8e44ad;">Roxo:</strong> Resíduos radioativos</li>
                        <li><strong style="color: #e67e22;">Laranja:</strong> Resíduos perigosos</li>
                        <li><strong style="color: #7f8c8d;">Preto:</strong> Madeira</li>
                        <li><strong style="color: #d35400;">Marrom:</strong> Resíduos orgânicos</li>
                    </ul>
                    
                    <h4>Onde descartar itens especiais em Fortaleza:</h4>
                    <ul>
                        <li><strong>Óleo de cozinha:</strong> Supermercados Pão de Açúcar, lojas Leroy Merlin, postos Petrobras</li>
                        <li><strong>Pilhas e baterias:</strong> Lojas C&A, Riachuelo, Renner, Leroy Merlin</li>
                        <li><strong>Eletrônicos:</strong> Ecopontos da Prefeitura, lojas de eletrônicos como Fast Shop e Magazine Luiza</li>
                        <li><strong>Medicamentos vencidos:</strong> Farmácias como Pague Menos, Extrafarma e postos de saúde</li>
                    </ul>
                    
                    <p>Lembre-se: o descarte correto começa com a separação em casa!</p>
                </div>
            `;
            break;
            
        case "compras-conscientes":
            title = "Compras Conscientes";
            content = `
                <div class="education-modal-content">
                    <h3>Como fazer escolhas sustentáveis no dia a dia</h3>
                    <p>Fazer compras conscientes significa considerar o impacto ambiental e social dos produtos que consumimos.</p>
                    
                    <h4>Dicas para compras mais sustentáveis:</h4>
                    <ul>
                        <li><strong>Prefira produtos locais:</strong> No Ceará, priorize frutas, verduras e artesanato local para reduzir a pegada de carbono do transporte e fortalecer a economia regional.</li>
                        <li><strong>Evite embalagens desnecessárias:</strong> Leve suas próprias sacolas, compre a granel e prefira produtos com menos embalagem.</li>
                        <li><strong>Verifique a origem:</strong> Busque produtos com certificações ambientais e de comércio justo.</li>
                        <li><strong>Planeje suas compras:</strong> Faça listas para evitar compras por impulso e desperdício.</li>
                        <li><strong>Considere a durabilidade:</strong> Prefira produtos de qualidade que durem mais tempo.</li>
                    </ul>
                    
                    <h4>Onde encontrar produtos sustentáveis em Fortaleza:</h4>
                    <ul>
                        <li><strong>Feiras agroecológicas:</strong> Feira da Agricultura Familiar (Praça Luíza Távora), Feira Agroecológica do Benfica</li>
                        <li><strong>Lojas a granel:</strong> Mercado Granel, Empório Delícia</li>
                        <li><strong>Artesanato local:</strong> Centro de Artesanato do Ceará (CEART), Mercado Central</li>
                    </ul>
                    
                    <p>Lembre-se: cada compra é um voto no tipo de mundo que você quer!</p>
                </div>
            `;
            break;
            
        case "economia-energia":
            title = "Economia de Energia";
            content = `
                <div class="education-modal-content">
                    <h3>Como reduzir seu consumo energético</h3>
                    <p>Economizar energia não só reduz sua conta de luz, mas também diminui a pressão sobre os recursos naturais e a emissão de gases de efeito estufa.</p>
                    
                    <h4>Dicas para economizar energia no Ceará:</h4>
                    <ul>
                        <li><strong>Aproveite a luz natural:</strong> O Ceará tem sol abundante durante quase todo o ano. Abra janelas e cortinas durante o dia.</li>
                        <li><strong>Use lâmpadas LED:</strong> Consomem até 80% menos energia e duram muito mais.</li>
                        <li><strong>Desligue aparelhos da tomada:</strong> Aparelhos em standby podem representar até 15% do consumo residencial.</li>
                        <li><strong>Regule o ar-condicionado:</strong> Cada grau abaixo de 23°C aumenta o consumo em cerca de 10%.</li>
                        <li><strong>Considere energia solar:</strong> O Ceará tem um dos maiores potenciais solares do Brasil, com mais de 2.800 horas de sol por ano.</li>
                    </ul>
                    
                    <h4>Programas de incentivo no Ceará:</h4>
                    <ul>
                        <li><strong>Tarifa Social de Energia:</strong> Desconto na conta de luz para famílias de baixa renda.</li>
                        <li><strong>Programa de Eficiência Energética da Enel:</strong> Troca de lâmpadas e geladeiras antigas por modelos mais eficientes.</li>
                        <li><strong>FITCeará:</strong> Incentivos para instalação de energia solar em residências e empresas.</li>
                    </ul>
                    
                    <p>Lembre-se: a energia mais limpa é aquela que não precisamos usar!</p>
                </div>
            `;
            break;
            
        case "uso-agua":
            title = "Uso Consciente da Água";
            content = `
                <div class="education-modal-content">
                    <h3>Como preservar este recurso vital no semiárido</h3>
                    <p>No Ceará, estado marcado por períodos de seca, o uso consciente da água é ainda mais importante.</p>
                    
                    <h4>Dicas para economizar água:</h4>
                    <ul>
                        <li><strong>Tome banhos curtos:</strong> Reduzir o tempo de banho de 15 para 5 minutos economiza até 90 litros de água.</li>
                        <li><strong>Feche a torneira:</strong> Ao escovar os dentes, fazer a barba ou ensaboar louças.</li>
                        <li><strong>Reuse água:</strong> A água da máquina de lavar pode ser usada para limpar calçadas.</li>
                        <li><strong>Conserte vazamentos:</strong> Uma torneira pingando pode desperdiçar até 46 litros por dia.</li>
                        <li><strong>Captação de água da chuva:</strong> Mesmo no semiárido, a água das chuvas pode ser armazenada para uso não potável.</li>
                    </ul>
                    
                    <h4>Distribuição do uso da água no Ceará:</h4>
                    <ul>
                        <li><strong>58%:</strong> Irrigação agrícola</li>
                        <li><strong>23%:</strong> Abastecimento urbano</li>
                        <li><strong>13%:</strong> Indústria</li>
                        <li><strong>3%:</strong> Abastecimento rural</li>
                        <li><strong>3%:</strong> Outros usos</li>
                    </ul>
                    
                    <p>Lembre-se: no semiárido, cada gota conta!</p>
                </div>
            `;
            break;
            
        default:
            title = "Informação não disponível";
            content = "<p>Desculpe, não temos informações detalhadas sobre este tópico no momento.</p>";
    }
    
    const modal = createModal(`education-modal-${cardId}`, title);
    modal.querySelector(".modal-body").innerHTML = content;
    document.body.appendChild(modal);
}

// === GRÁFICOS E VISUALIZAÇÕES ===

// Inicializar gráficos
function initializeCharts() {
    // Adicionar script do Chart.js se ainda não estiver carregado
    if (!window.Chart) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = createCharts;
        document.head.appendChild(script);
    } else {
        createCharts();
    }
}

// Criar gráficos
function createCharts() {
    // Verificar se o Chart.js foi carregado
    if (!window.Chart) {
        console.error('Chart.js não foi carregado corretamente.');
        return;
    }
    
    // Adicionar containers para os gráficos na seção de dados
    const dataSection = document.querySelector('.data-and-graphs-section .container');
    
    if (dataSection) {
        // Criar container para os gráficos
        const chartsContainer = document.createElement('div');
        chartsContainer.className = 'charts-container';
        chartsContainer.innerHTML = `
            <div class="chart-item">
                <h3>Uso da Água no Ceará</h3>
                <div class="chart-wrapper">
                    <canvas id="waterUsageChart"></canvas>
                </div>
                <p class="chart-source">Fonte: TRT7 - Consumo Consciente e Água</p>
            </div>
            <div class="chart-item">
                <h3>Preferência por Marcas Sustentáveis</h3>
                <div class="chart-wrapper">
                    <canvas id="sustainableBrandsChart"></canvas>
                </div>
                <p class="chart-source">Fonte: Frosty - Sustentabilidade e Consumo</p>
            </div>
            <div class="chart-item">
                <h3>Ranking de Sustentabilidade Ambiental</h3>
                <div class="chart-wrapper">
                    <canvas id="sustainabilityRankingChart"></canvas>
                </div>
                <p class="chart-source">Fonte: Governo do Ceará - Sustentabilidade Ambiental</p>
            </div>
        `;
        
        // Inserir os gráficos após os itens de dados existentes
        dataSection.appendChild(chartsContainer);
        
        // Criar os gráficos
        createWaterUsageChart();
        createSustainableBrandsChart();
        createSustainabilityRankingChart();
        
        // Adicionar estilos para os gráficos
        addChartStyles();
    }
}

// Criar gráfico de uso da água
function createWaterUsageChart() {
    const ctx = document.getElementById('waterUsageChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Irrigação agrícola', 'Abastecimento urbano', 'Indústria', 'Abastecimento rural', 'Outros'],
            datasets: [{
                data: [58, 23, 13, 3, 3],
                backgroundColor: [
                    '#2ecc71',
                    '#3498db',
                    '#e74c3c',
                    '#f1c40f',
                    '#95a5a6'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: 'Distribuição do Uso da Água no Ceará (%)'
                }
            }
        }
    });
}

// Criar gráfico de preferência por marcas sustentáveis
function createSustainableBrandsChart() {
    const ctx = document.getElementById('sustainableBrandsChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Preferem marcas sustentáveis', 'Indiferentes'],
            datasets: [{
                label: 'Porcentagem de consumidores',
                data: [88, 12],
                backgroundColor: [
                    '#2ecc71',
                    '#95a5a6'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Preferência dos Consumidores por Marcas Sustentáveis'
                }
            }
        }
    });
}

// Criar gráfico de ranking de sustentabilidade
function createSustainabilityRankingChart() {
    const ctx = document.getElementById('sustainabilityRankingChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'horizontalBar',
        data: {
            labels: ['Ceará', 'Pernambuco', 'Bahia', 'Rio Grande do Norte', 'Paraíba'],
            datasets: [{
                label: 'Posição no ranking nacional',
                data: [12, 15, 18, 20, 22],
                backgroundColor: [
                    '#2ecc71',
                    '#3498db',
                    '#e74c3c',
                    '#f1c40f',
                    '#9b59b6'
                ],
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            scales: {
                x: {
                    beginAtZero: true,
                    reverse: true,
                    title: {
                        display: true,
                        text: 'Posição no Ranking (menor = melhor)'
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Ranking de Sustentabilidade Ambiental - Estados do Nordeste'
                }
            }
        }
    });
}

// Adicionar estilos para os gráficos
function addChartStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .charts-container {
            margin-top: 3rem;
        }
        
        .chart-item {
            background: var(--white);
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
        }
        
        .chart-item h3 {
            color: var(--primary-green);
            margin-bottom: 1rem;
            font-size: 1.5rem;
            text-align: center;
        }
        
        .chart-wrapper {
            height: 300px;
            position: relative;
            margin-bottom: 1rem;
        }
        
        .chart-source {
            text-align: right;
            font-size: 0.8rem;
            color: var(--gray-600);
            font-style: italic;
        }
        
        @media (max-width: 768px) {
            .chart-wrapper {
                height: 250px;
            }
        }
    `;
    
    document.head.appendChild(style);
}

