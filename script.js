const quizData = {
    easy: [
        {
            question: "Est-ce que chaque enfant a le droit d'aller à l'école pour apprendre et s'amuser ?",
            answers: [
                { text: "Oui, c'est un droit très important.", correct: true },
                { text: "Non, l'école n'est pas pour tous les enfants.", correct: false }
            ]
        },
        {
            question: "Si tu es malade, as-tu le droit d'aller chez le médecin pour être soigné ?",
            answers: [
                { text: "Oui, c'est le droit à la santé.", correct: true },
                { text: "Non, il faut rester à la maison sans rien faire.", correct: false }
            ]
        },
        {
            question: "Est-ce que tu as le droit de jouer avec tes amis et de faire du sport ?",
            answers: [
                { text: "Oui, le jeu est important pour les enfants.", correct: true },
                { text: "Non, il faut toujours travailler et ne pas jouer.", correct: false }
            ]
        },
        {
            question: "Est-ce que tes parents doivent te protéger et prendre soin de toi ?",
            answers: [
                { text: "Oui, ils doivent assurer ta sécurité.", correct: true },
                { text: "Non, tu dois te débrouiller tout seul.", correct: false }
            ]
        },
        {
            question: "As-tu le droit de dire ce que tu penses et d'exprimer tes idées ?",
            answers: [
                { text: "Oui, ta voix est importante.", correct: true },
                { text: "Non, il faut toujours se taire.", correct: false }
            ]
        },
        {
            question: "Si tes parents ne sont plus là, est-ce que tu as le droit d'être aidé et protégé ?",
            answers: [
                { text: "Oui, la société doit prendre soin de toi.", correct: true },
                { text: "Non, tu serais tout seul.", correct: false }
            ]
        },
        {
            question: "As-tu le droit de ne pas être maltraité ou puni méchamment ?",
            answers: [
                { text: "Oui, c'est le droit à la protection contre les violences.", correct: true },
                { text: "Non, les adultes ont le droit de te faire du mal.", correct: false }
            ]
        },
        {
            question: "Est-ce que chaque enfant a le droit d'avoir un nom et d'être reconnu par son pays ?",
            answers: [
                { text: "Oui, c'est le droit à une identité.", correct: true },
                { text: "Non, ce n'est pas important.", correct: false }
            ]
        },
        {
            question: "Si tu vis avec tes parents, as-tu le droit de ne pas être séparé d'eux sans bonne raison ?",
            answers: [
                { text: "Oui, tu as le droit de vivre en famille.", correct: true },
                { text: "Non, on peut te séparer de ta famille n'importe quand.", correct: false }
            ]
        },
        {
            question: "As-tu le droit d'être aidé si tu es réfugié ou que tu as quitté ton pays ?",
            answers: [
                { text: "Oui, la protection des enfants est pour tous.", correct: true },
                { text: "Non, ce n'est pas un droit.", correct: false }
            ]
        }
    ],
    medium: [
        {
            question: "La Convention internationale des droits de l'enfant a été adoptée par l'ONU en quelle année ?",
            answers: [
                { text: "1989", correct: true },
                { text: "1975", correct: false },
                { text: "2000", correct: false }
            ]
        },
        {
            question: "Un enfant a le droit à une identité, ce qui signifie qu'il a le droit d'avoir :",
            answers: [
                { text: "Un téléphone portable.", correct: false },
                { text: "Un nom et une nationalité.", correct: true },
                { text: "Sa propre chambre.", correct: false }
            ]
        },
        {
            question: "Le droit à l'éducation est important car il permet aux enfants de :",
            answers: [
                { text: "Faire la grasse matinée.", correct: false },
                { text: "Apprendre et se développer.", correct: true },
                { text: "Regarder la télévision toute la journée.", correct: false }
            ]
        },
        {
            question: "Quel droit protège les enfants des travaux dangereux ?",
            answers: [
                { text: "Le droit au jeu et au repos.", correct: true },
                { text: "Le droit au salaire.", correct: false },
                { text: "Le droit de s'ennuyer.", correct: false }
            ]
        },
        {
            question: "Le droit à la liberté d'expression signifie que :",
            answers: [
                { text: "Les enfants peuvent dire ce qu'ils veulent sans conséquence.", correct: false },
                { text: "Les enfants peuvent donner leur avis sur les sujets qui les concernent.", correct: true },
                { text: "Les enfants peuvent faire ce qu'ils veulent.", correct: false }
            ]
        },
        {
            question: "Un enfant a le droit à la santé. Cela inclut :",
            answers: [
                { text: "Le droit à une alimentation saine et à des soins médicaux.", correct: true },
                { text: "Le droit d'avoir des médicaments gratuits, même sans ordonnance.", correct: false },
                { text: "Le droit de ne jamais tomber malade.", correct: false }
            ]
        },
        {
            question: "Le droit à la protection s'applique à tous les enfants, sans distinction. Ce principe est appelé :",
            answers: [
                { text: "Non-discrimination.", correct: true },
                { text: "Égalité des richesses.", correct: false },
                { text: "Loisir pour tous.", correct: false }
            ]
        },
        {
            question: "Le droit à la famille signifie que les enfants ont le droit de :",
            answers: [
                { text: "Faire ce qu'ils veulent.", correct: false },
                { text: "Rester en contact avec leurs parents.", correct: true },
                { text: "Avoir autant de jouets qu'ils le souhaitent.", correct: false }
            ]
        },
        {
            question: "Quel est le rôle principal des gouvernements par rapport aux droits de l'enfant ?",
            answers: [
                { text: "Organiser des fêtes.", correct: false },
                { text: "S'assurer que ces droits sont respectés.", correct: true },
                { text: "Donner de l'argent à tous les enfants.", correct: false }
            ]
        },
        {
            question: "Un enfant a le droit d'être protégé contre les guerres et les conflits armés. Cela fait partie de quel droit ?",
            answers: [
                { text: "Le droit à la paix.", correct: true },
                { text: "Le droit au silence.", correct: false },
                { text: "Le droit de voyager.", correct: false }
            ]
        }
    ],
    hard: [
        {
            question: "Quel article de la Convention internationale des droits de l'enfant (CIDE) garantit le droit à la liberté d'expression ?",
            answers: [
                { text: "Article 12", correct: false },
                { text: "Article 13", correct: true },
                { text: "Article 14", correct: false }
            ]
        },
        {
            question: "Quel principe de la CIDE stipule que toutes les décisions concernant un enfant doivent tenir compte de son meilleur intérêt ?",
            answers: [
                { text: "L'intérêt supérieur de l'enfant.", correct: true },
                { text: "L'intérêt de la famille.", correct: false },
                { text: "L'intérêt de la société.", correct: false }
            ]
        },
        {
            question: "Quel est l'âge de la majorité civile dans la plupart des pays selon la CIDE ?",
            answers: [
                { text: "16 ans", correct: false },
                { text: "21 ans", correct: false },
                { text: "18 ans", correct: true }
            ]
        },
        {
            question: "Quel droit est souvent associé à la protection des enfants contre l'exploitation sexuelle ?",
            answers: [
                { text: "Le droit à la dignité et à la protection.", correct: true },
                { text: "Le droit à l'honneur.", correct: false },
                { text: "Le droit à l'intimité.", correct: false }
            ]
        },
        {
            question: "Le droit à la vie et au développement est un principe fondamental. Que signifie 'droit au développement' ?",
            answers: [
                { text: "Le droit de construire des choses.", correct: false },
                { text: "Le droit d'atteindre son plein potentiel physique et intellectuel.", correct: true },
                { text: "Le droit de devenir un adulte.", correct: false }
            ]
        },
        {
            question: "Un enfant a le droit à la protection contre la vente, la traite ou les enlèvements. C'est le but de quel article ?",
            answers: [
                { text: "Article 35", correct: true },
                { text: "Article 36", correct: false },
                { text: "Article 37", correct: false }
            ]
        },
        {
            question: "Le droit de l'enfant de ne pas être contraint au mariage est un principe lié à :",
            answers: [
                { text: "La liberté de choix.", correct: true },
                { text: "L'égalité des sexes.", correct: false },
                { text: "La liberté religieuse.", correct: false }
            ]
        },
        {
            question: "La CIDE reconnaît un droit spécial aux enfants handicapés. Lequel ?",
            answers: [
                { text: "Le droit de vivre à part.", correct: false },
                { text: "Le droit à une vie pleine et décente.", correct: true },
                { text: "Le droit à l'invalidité.", correct: false }
            ]
        },
        {
            question: "Le droit à la liberté de pensée, de conscience et de religion est un droit important. Quel est son but ?",
            answers: [
                { text: "Protéger les enfants de toutes les croyances.", correct: true },
                { text: "Les obliger à suivre une religion.", correct: false },
                { text: "Leur interdire de croire en quelque chose.", correct: false }
            ]
        },
        {
            question: "L'article 28 de la CIDE porte sur le droit à l'éducation. Qu'ajoute-t-il ?",
            answers: [
                { text: "Le droit d'avoir une école près de chez soi.", correct: false },
                { text: "Le droit d'avoir un accès gratuit à l'enseignement primaire.", correct: true },
                { text: "Le droit d'avoir des devoirs de vacances.", correct: false }
            ]
        }
    ]
};
let currentLevel;
let currentQuestions;
let currentQuestionIndex = 0;
let score = 0;

// Éléments du DOM
const difficultySection = document.getElementById('difficulty-selection');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const finalMessage = document.getElementById('final-message');
const restartButton = document.getElementById('restart-button');
const easyButton = document.getElementById('easy-button');
const mediumButton = document.getElementById('medium-button');
const hardButton = document.getElementById('hard-button');

// Fonction pour charger une question
function loadQuestion() {
    // Vérifier si toutes les questions ont été posées
    if (currentQuestionIndex >= currentQuestions.length) {
        showResults();
        return;
    }

    const currentQuestion = currentQuestions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    answersContainer.innerHTML = ''; // Vider les anciennes réponses

    // Afficher le compteur de questions
    questionCounter.innerText = `Question ${currentQuestionIndex + 1} / 10`;

    // Créer les boutons de réponse
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('answer-button');
        
        // Ajouter un attribut pour savoir si la réponse est correcte
        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener('click', selectAnswer);
        answersContainer.appendChild(button);
    });
}

// Fonction pour gérer la sélection d'une réponse
function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    // Mettre à jour le score
    if (isCorrect) {
        score++;
        selectedButton.classList.add('correct');
    } else {
        selectedButton.classList.add('wrong');
        // Trouver et afficher la bonne réponse
        const correctButton = Array.from(answersContainer.children).find(button => button.dataset.correct === "true");
        correctButton.classList.add('correct');
    }

    // Désactiver tous les boutons après la sélection
    Array.from(answersContainer.children).forEach(button => {
        button.disabled = true;
    });

    // Passer à la question suivante après un court délai
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1000); // Délai de 1 seconde
}

// Fonction pour afficher l'écran de résultats
function showResults() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');
    scoreDisplay.innerText = score;
    
    // Afficher un message d'encouragement
    let message = "";
    if (score >= 8) {
        message = "Fantastique ! Tu es un expert des droits des enfants ! 🎉";
    } else if (score >= 5) {
        message = "Très bien ! Tu as une bonne connaissance des droits. Continue comme ça ! 😉";
    } else {
        message = "Tu as bien essayé ! L'apprentissage est un long voyage. Tu peux réessayer pour t'améliorer ! 💪";
    }
    finalMessage.innerText = message;
}

// Fonction pour recommencer le quiz
function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    resultsScreen.classList.add('hidden');
    difficultySection.classList.remove('hidden');
}

// Événements des boutons de niveau
easyButton.addEventListener('click', () => {
    currentLevel = 'easy';
    currentQuestions = quizData[currentLevel];
    difficultySection.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
});

mediumButton.addEventListener('click', () => {
    currentLevel = 'medium';
    currentQuestions = quizData[currentLevel];
    difficultySection.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
});

hardButton.addEventListener('click', () => {
    currentLevel = 'hard';
    currentQuestions = quizData[currentLevel];
    difficultySection.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
});

restartButton.addEventListener('click', restartQuiz);