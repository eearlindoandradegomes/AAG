// ----- JS QUIZ -----
// Perguntas do quiz:
const quizQuestions = [
    {
        question: "Qual porcentagem da superfície terrestre é coberta pelos oceanos?",
        options: ["50%", "65%", "71%", "80%"],
        correct: 2
    },
    {
        question: "Quanto do calor extra do aquecimento global é absorvido pelos oceanos?",
        options: ["50%", "70%", "85%", "93%"],
        correct: 3
    },
    {
        question: "Qual a área aproximada do Aquífero Guarani?",
        options: ["500 mil km²", "800 mil km²", "1,2 milhão de km²", "2 milhões de km²"],
        correct: 2
    },
    {
        question: "Qual é a área do Pantanal?",
        options: ["80.000 km²", "150.000 km²", "200.000 km²", "300.000 km²"],
        correct: 1
    },
    {
        question: "De onde vem 50-80% do oxigênio que respiramos?",
        options: ["Florestas tropicais", "Fitoplâncton marinho", "Algas marinhas", "Plantas terrestres"],
        correct: 1
    },
    {
        question: "Quantas espécies de peixes de água doce o MS possui?",
        options: ["150 espécies", "220 espécies", "325 espécies", "450 espécies"],
        correct: 2
    },
    {
        question: "Qual porcentagem do PIB do MS representa o agronegócio?",
        options: ["15%", "20%", "25%", "30%"],
        correct: 2
    },
    {
        question: "Quanto do CO₂ atmosférico é absorvido pelos oceanos?",
        options: ["10%", "15%", "25%", "35%"],
        correct: 2
    },
    {
        question: "Qual o aumento da temperatura global desde 1850?",
        options: ["0.8°C", "1.2°C", "1.5°C", "2.0°C"],
        correct: 1
    },
    {
        question: "Quantas espécies de aves dependem do ecossistema do Pantanal?",
        options: ["350 espécies", "500 espécies", "650 espécies", "800 espécies"],
        correct: 2
    }
];

// Variáveis
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

// Elementos do DOM
const quizStart = document.getElementById('quiz-start');
const quizActive = document.getElementById('quiz-active');
const resultadoQuiz = document.getElementById('resultado-quiz');
const startBtn = document.getElementById('start-quiz-button');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-quiz-btn');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const questionElement = document.getElementById('questoes-quiz');
const optionsContainer = document.getElementById('quiz-options');
const scoreNumber = document.getElementById('score-number');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const resultIcon = document.getElementById('result-icon');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

const mainButton = document.querySelector('.area-button .button');
if (mainButton) {
    mainButton.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
        setTimeout(startQuiz, 800);
    });
}

// Função para iniciar o quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    
    quizStart.style.display = 'none';
    quizActive.style.display = 'block';
    resultadoQuiz.style.display = 'none';
    
    loadQuestion();
}

// Função para carregar uma pergunta
function loadQuestion() {
    selectedAnswer = null;
    nextBtn.style.display = 'none';
    
    const question = quizQuestions[currentQuestion];
    
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Pergunta ${currentQuestion + 1} de ${quizQuestions.length}`;
    
    questionElement.textContent = question.question;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('quiz-option');
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index, optionElement));
        optionsContainer.appendChild(optionElement);
    });
}

// Função para selecionar uma opção
function selectOption(index, element) {
    if (selectedAnswer !== null) return; 
    
    selectedAnswer = index;
    const question = quizQuestions[currentQuestion];
    const allOptions = document.querySelectorAll('.quiz-option');
    
    allOptions.forEach(opt => opt.classList.add('disabled'));
    
    if (index === question.correct) {
        element.classList.add('correct');
        score++;
    } else {
        element.classList.add('incorrect');
        allOptions[question.correct].classList.add('correct');
    }
    
    setTimeout(() => {
        nextBtn.style.display = 'block';
    }, 800);
}

// Função para próxima pergunta
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Função para mostrar resultados
function showResults() {
    quizActive.style.display = 'none';
    resultadoQuiz.style.display = 'block';
    
    scoreNumber.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;
    
    if (percentage === 100) {
        resultIcon.innerHTML = '<i class="bi bi-trophy-fill" style="color: #ffd700;"></i>';
        resultTitle.textContent = 'Excelente! 🎉';
        resultMessage.textContent = 'Você domina completamente o tema da cultura oceânica e suas conexões com o MS! Parabéns!';
    } else if (percentage >= 70) {
        resultIcon.innerHTML = '<i class="bi bi-star-fill" style="color: #00d4ff;"></i>';
        resultTitle.textContent = 'Muito Bom! 👏';
        resultMessage.textContent = 'Você tem um ótimo conhecimento sobre o tema! Continue aprendendo sobre a importância dos oceanos.';
    } else if (percentage >= 50) {
        resultIcon.innerHTML = '<i class="bi bi-check-circle-fill" style="color: #6b5fff;"></i>';
        resultTitle.textContent = 'Bom trabalho! 👍';
        resultMessage.textContent = 'Você está no caminho certo! Revise o conteúdo para aprofundar seus conhecimentos.';
    } else {
        resultIcon.innerHTML = '<i class="bi bi-arrow-repeat" style="color: #ff2d95;"></i>';
        resultTitle.textContent = 'Precisa melhorar 📚';
        resultMessage.textContent = 'Que tal reler o conteúdo e tentar novamente? O aprendizado é uma jornada!';
    }
}

// Função para reiniciar o quiz
function restartQuiz() {
    resultadoQuiz.style.display = 'none';
    quizStart.style.display = 'block';
}

// Animação scroll para o quiz ao clicar no menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Matheus Manja 