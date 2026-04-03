// 전역 변수
let currentTestType = '';
let currentLevel = '';
let currentQuestionCount = 10;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let isFlipped = false;
let wrongAnswers = []; // 틀린 문제 저장

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('totalWords').textContent = vocabulary.length;
});

// 화면 전환
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// 메뉴로 돌아가기
function goToMenu() {
    showScreen('menu');
    resetTest();
}

// 테스트 초기화
function resetTest() {
    currentTestType = '';
    currentLevel = '';
    currentQuestionCount = 10;
    currentQuestions = [];
    currentQuestionIndex = 0;
    score = 0;
    isFlipped = false;
    wrongAnswers = [];
}

// 레벨 선택 화면 표시
function showLevelSelect(testType) {
    currentTestType = testType;
    showScreen('levelSelect');
}

// 레벨 선택 후 문제 수 선택 화면으로
function selectLevel(level) {
    currentLevel = level;
    showScreen('questionCountSelect');
}

// 문제 수와 함께 시험 시작
function startTestWithCount(count) {
    currentQuestionCount = count;
    const vocab = getVocabularyByLevel(currentLevel);
    currentQuestions = generateRandomQuestions(vocab, count);
    startMultipleChoice();
}

// 레벨별 단어 필터링
function getVocabularyByLevel(level) {
    if (level === 'all') {
        return vocabulary;
    }
    return vocabulary.filter(word => word.level === level);
}

// 히라가나 변형 맵 (헷갈리게 만들기)
const hiraganaVariations = {
    'か': ['が', 'は', 'た'],
    'き': ['ぎ', 'し', 'ち'],
    'く': ['ぐ', 'つ', 'す'],
    'け': ['げ', 'せ', 'て'],
    'こ': ['ご', 'そ', 'と'],
    'さ': ['ざ', 'た', 'は'],
    'し': ['じ', 'ち', 'り'],
    'す': ['ず', 'つ', 'く'],
    'せ': ['ぜ', 'て', 'け'],
    'そ': ['ぞ', 'と', 'こ'],
    'た': ['だ', 'た', 'か'],
    'ち': ['ぢ', 'し', 'き'],
    'つ': ['づ', 'す', 'く'],
    'て': ['で', 'せ', 'け'],
    'と': ['ど', 'そ', 'こ'],
    'は': ['ば', 'ぱ', 'か'],
    'ひ': ['び', 'ぴ', 'き'],
    'ふ': ['ぶ', 'ぷ', 'う'],
    'へ': ['べ', 'ぺ', 'け'],
    'ほ': ['ぼ', 'ぽ', 'こ'],
    'が': ['か', 'は', 'た'],
    'ぎ': ['き', 'し', 'ち'],
    'ぐ': ['く', 'つ', 'す'],
    'げ': ['け', 'せ', 'て'],
    'ご': ['こ', 'そ', 'と'],
    'ざ': ['さ', 'た', 'は'],
    'じ': ['し', 'ち', 'り'],
    'ず': ['す', 'つ', 'く'],
    'ぜ': ['せ', 'て', 'け'],
    'ぞ': ['そ', 'と', 'こ'],
    'だ': ['た', 'だ', 'か'],
    'ぢ': ['ち', 'じ', 'き'],
    'づ': ['つ', 'ず', 'く'],
    'で': ['て', 'せ', 'け'],
    'ど': ['と', 'そ', 'こ'],
    'ば': ['は', 'ぱ', 'か'],
    'び': ['ひ', 'ぴ', 'き'],
    'ぶ': ['ふ', 'ぷ', 'う'],
    'べ': ['へ', 'ぺ', 'け'],
    'ぼ': ['ほ', 'ぽ', 'こ'],
    'ぱ': ['は', 'ば', 'か'],
    'ぴ': ['ひ', 'び', 'き'],
    'ぷ': ['ふ', 'ぶ', 'う'],
    'ぺ': ['へ', 'べ', 'け'],
    'ぽ': ['ほ', 'ぼ', 'こ']
};

// 히라가나 문자열 변형 (헷갈리게)
function createConfusingHiragana(original) {
    const variations = [];
    const chars = original.split('');

    // 첫 글자 변형
    if (chars.length > 0 && hiraganaVariations[chars[0]]) {
        const alternatives = hiraganaVariations[chars[0]];
        for (let alt of alternatives) {
            const newWord = alt + original.slice(1);
            if (newWord !== original) {
                variations.push(newWord);
            }
        }
    }

    // 중간 글자 변형
    if (chars.length > 2) {
        const midIndex = Math.floor(chars.length / 2);
        if (hiraganaVariations[chars[midIndex]]) {
            const alternatives = hiraganaVariations[chars[midIndex]];
            for (let alt of alternatives) {
                const newWord = original.slice(0, midIndex) + alt + original.slice(midIndex + 1);
                if (newWord !== original) {
                    variations.push(newWord);
                }
            }
        }
    }

    // 마지막 글자 변형
    if (chars.length > 1 && hiraganaVariations[chars[chars.length - 1]]) {
        const alternatives = hiraganaVariations[chars[chars.length - 1]];
        for (let alt of alternatives) {
            const newWord = original.slice(0, -1) + alt;
            if (newWord !== original) {
                variations.push(newWord);
            }
        }
    }

    return variations;
}

// 랜덤 문제 생성
function generateRandomQuestions(vocab, count = 10) {
    const shuffled = [...vocab].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, vocab.length));
}


// 객관식 시험 시작
function startMultipleChoice() {
    showScreen('multipleTest');
    currentQuestionIndex = 0;
    score = 0;
    displayMultipleChoice();
}

// 객관식 문제 표시
function displayMultipleChoice() {
    const question = currentQuestions[currentQuestionIndex];

    // 랜덤하게 두 가지 유형 중 하나 선택
    const questionType = Math.random() > 0.5 ? 'meaning' : 'reading';

    // 문제 텍스트 설정 (한자만 표시)
    const questionElement = document.getElementById('questionTextMC');

    if (questionType === 'meaning') {
        questionElement.innerHTML = `
            <div style="font-size: 2.5em; margin-bottom: 10px;">${question.kanji}</div>
            <div style="font-size: 1.2em; color: #888;">${question.hiragana}</div>
        `;
    } else {
        questionElement.innerHTML = `
            <div style="font-size: 2.5em;">${question.kanji}</div>
            <div style="font-size: 1em; color: #888; margin-top: 10px;">발음을 선택하세요</div>
        `;
    }

    const correctAnswer = questionType === 'meaning' ? question.korean : question.hiragana;

    document.getElementById('currentQuestionMC').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestionsMC').textContent = currentQuestions.length;
    document.getElementById('scoreMC').textContent = score;
    document.getElementById('feedbackMC').textContent = '';
    document.getElementById('feedbackMC').className = 'feedback';

    let wrongAnswers = [];

    if (questionType === 'meaning') {
        // 뜻 문제: 다른 단어의 뜻에서 오답 생성
        const levelVocab = getVocabularyByLevel(currentLevel);
        wrongAnswers = levelVocab
            .filter(v => v !== question && v.korean !== question.korean)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(v => v.korean);
    } else {
        // 발음 문제: 헷갈리는 발음으로 오답 생성
        const confusingVariations = createConfusingHiragana(question.hiragana);

        // 충분한 변형이 있으면 사용, 없으면 다른 단어의 발음 사용
        if (confusingVariations.length >= 3) {
            wrongAnswers = confusingVariations.slice(0, 3);
        } else {
            wrongAnswers = [...confusingVariations];
            const levelVocab = getVocabularyByLevel(currentLevel);
            const additionalWrong = levelVocab
                .filter(v => v !== question && v.hiragana !== question.hiragana)
                .sort(() => Math.random() - 0.5)
                .slice(0, 3 - wrongAnswers.length)
                .map(v => v.hiragana);
            wrongAnswers = [...wrongAnswers, ...additionalWrong];
        }
    }

    // 정답과 오답 섞기
    const options = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);

    // 옵션 버튼 생성
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkMultipleChoice(option, correctAnswer, questionType, question);
        container.appendChild(btn);
    });
}

// 객관식 답안 확인
function checkMultipleChoice(selected, correct, questionType, question) {
    const isCorrect = selected === correct;
    const buttons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedbackMC');

    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correct) {
            btn.classList.add('correct');
        } else if (btn.textContent === selected && !isCorrect) {
            btn.classList.add('wrong');
        }
    });

    if (isCorrect) {
        score++;
        feedback.textContent = '정답입니다!';
        feedback.className = 'feedback correct';
        document.getElementById('scoreMC').textContent = score;
    } else {
        // 오답일 때 정답과 함께 추가 정보 표시
        let answerDisplay;
        if (questionType === 'meaning') {
            answerDisplay = `${correct} (발음: ${question.hiragana})`;
        } else {
            answerDisplay = `${correct} (뜻: ${question.korean})`;
        }
        feedback.textContent = `틀렸습니다. 정답: ${answerDisplay}`;
        feedback.className = 'feedback wrong';

        // 틀린 문제 저장
        wrongAnswers.push({
            question: question,
            questionType: questionType,
            userAnswer: selected,
            correctAnswer: correct
        });
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            displayMultipleChoice();
        } else {
            showResult();
        }
    }, 1500);
}

// 플래시카드 시작
function startFlashcard() {
    showScreen('flashcard');
    currentQuestionIndex = 0;
    isFlipped = false;
    displayFlashcard();
}

// 플래시카드 표시
function displayFlashcard() {
    const card = currentQuestions[currentQuestionIndex];

    // 앞면: 한자 + 히라가나
    document.getElementById('flashcardFront').innerHTML = `
        <div style="font-size: 2.5em; margin-bottom: 10px;">${card.kanji}</div>
        <div style="font-size: 1.2em; color: #666;">${card.hiragana}</div>
    `;

    // 뒷면: 한국어
    document.getElementById('flashcardBack').innerHTML = `
        <div style="font-size: 2em;">${card.korean}</div>
    `;

    document.getElementById('currentCard').textContent = currentQuestionIndex + 1;
    document.getElementById('totalCards').textContent = currentQuestions.length;

    // 카드 뒤집기 초기화
    const inner = document.getElementById('flashcardInner');
    inner.classList.remove('flipped');
    isFlipped = false;
}

// 카드 뒤집기
function flipCard() {
    const inner = document.getElementById('flashcardInner');
    isFlipped = !isFlipped;

    if (isFlipped) {
        inner.classList.add('flipped');
    } else {
        inner.classList.remove('flipped');
    }
}

// 이전 카드
function previousCard() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayFlashcard();
    }
}

// 다음 카드
function nextCard() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        displayFlashcard();
    }
}

// 결과 표시
function showResult() {
    showScreen('result');

    const total = currentQuestions.length;
    const percentage = Math.round((score / total) * 100);

    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalTotal').textContent = total;
    document.getElementById('percentage').textContent = percentage;

    let message = '';
    if (percentage >= 90) {
        message = '완벽합니다! 훌륭해요!';
    } else if (percentage >= 70) {
        message = '잘했습니다! 조금만 더 노력하면 완벽해요!';
    } else if (percentage >= 50) {
        message = '괜찮아요! 더 연습하면 좋아질 거예요!';
    } else {
        message = '힘내세요! 다시 도전해보세요!';
    }

    document.getElementById('resultMessage').textContent = message;

    // 오답노트 버튼 표시/숨김
    const wrongAnswerBtn = document.getElementById('wrongAnswerBtn');
    if (wrongAnswers.length > 0) {
        wrongAnswerBtn.style.display = 'block';
    } else {
        wrongAnswerBtn.style.display = 'none';
    }
}

// 다시 풀기
function retryTest() {
    const level = currentLevel;
    const testType = currentTestType;
    const count = currentQuestionCount;
    resetTest();
    currentTestType = testType;
    currentLevel = level;
    currentQuestionCount = count;

    if (testType === 'flashcard') {
        const vocab = getVocabularyByLevel(level);
        currentQuestions = generateRandomQuestions(vocab, count);
        startFlashcard();
    } else {
        const vocab = getVocabularyByLevel(level);
        currentQuestions = generateRandomQuestions(vocab, count);
        startMultipleChoice();
    }
}

// 오답노트 PDF 다운로드
async function downloadWrongAnswersPDF() {
    if (wrongAnswers.length === 0) {
        alert('틀린 문제가 없습니다!');
        return;
    }

    // 임시 HTML 컨테이너 생성
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = '800px';
    container.style.padding = '40px';
    container.style.backgroundColor = 'white';
    container.style.fontFamily = 'Arial, sans-serif';

    const date = new Date().toLocaleDateString('ko-KR');

    let html = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #667eea; margin-bottom: 10px;">JLPT 오답노트</h1>
            <p style="color: #666;">작성일: ${date}</p>
            <p style="color: #666;">틀린 문제 수: ${wrongAnswers.length}개</p>
        </div>
    `;

    wrongAnswers.forEach((item, index) => {
        const q = item.question;
        const typeText = item.questionType === 'meaning' ? '뜻 맞추기' : '발음 맞추기';

        html += `
            <div style="margin-bottom: 25px; padding: 15px; border: 2px solid #e0e0e0; border-radius: 10px;">
                <div style="font-size: 16px; font-weight: bold; margin-bottom: 10px;">
                    문제 ${index + 1}. [${typeText}]
                </div>
                <div style="font-size: 24px; margin-bottom: 8px;">
                    ${q.kanji}
                </div>
                <div style="font-size: 14px; color: #666; margin-bottom: 5px;">
                    발음: ${q.hiragana}
                </div>
                <div style="font-size: 14px; color: #666; margin-bottom: 15px;">
                    뜻: ${q.korean}
                </div>
                <div style="padding: 10px; background: #fff5f5; border-left: 4px solid #f44336; margin-bottom: 8px;">
                    <span style="color: #f44336; font-weight: bold;">✗ 내 답:</span> ${item.userAnswer}
                </div>
                <div style="padding: 10px; background: #f0f8f0; border-left: 4px solid #4caf50;">
                    <span style="color: #4caf50; font-weight: bold;">✓ 정답:</span> ${item.correctAnswer}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    document.body.appendChild(container);

    try {
        // HTML을 캔버스로 변환
        const canvas = await html2canvas(container, {
            scale: 2,
            useCORS: true,
            logging: false
        });

        // PDF 생성
        const { jsPDF } = window.jspdf;
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgData = canvas.toDataURL('image/png');

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`JLPT_오답노트_${date}.pdf`);
    } catch (error) {
        console.error('PDF 생성 중 오류:', error);
        alert('PDF 생성 중 오류가 발생했습니다.');
    } finally {
        // 임시 컨테이너 제거
        document.body.removeChild(container);
    }
}
