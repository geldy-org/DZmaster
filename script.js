const mainBtn = document.getElementById('main-execute');
const resultBox = document.getElementById('final-result');
const outputContainer = document.getElementById('output-container');

// 1. Система распознавания (OCR на фулл)
document.getElementById('file-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    const { data: { text } } = await Tesseract.recognize(file, 'rus+eng');
    document.getElementById('main-input').value = text;
});

// 2. Основной движок
mainBtn.addEventListener('click', async () => {
    const query = document.getElementById('main-input').value;
    
    // Имитация загрузки нейросети
    mainBtn.innerText = "ИДЕТ ВЫЧИСЛЕНИЕ...";
    
    // В реальности здесь идет FETCH к API (OpenAI/Gemini)
    setTimeout(() => {
        showResult(query);
    }, 1500);
});

function showResult(query) {
    mainBtn.innerText = "ЗАПУСТИТЬ АНАЛИЗ";
    outputContainer.classList.remove('hidden');
    
    // Пример вывода со всеми фишками
    resultBox.innerHTML = `
        <h3>АНАЛИЗ ЗАВЕРШЕН:</h3>
        <div class="step">
            <p><b>1. Ход решения:</b> Продифференцируем функцию по правилу...</p>
            <p><b>2. Формула:</b> $$f'(x) = \\lim_{\\Delta x \\to 0} \\frac{f(x+\\Delta x)-f(x)}{\\Delta x}$$</p>
        </div>
        <div class="answer"><b>ИТОГОВЫЙ ОТВЕТ:</b> x = 14</div>
    `;
    
    // Рендерим формулы
    MathJax.typeset();
    
    // Если в запросе есть "график", строим его автоматом
    if(query.includes("график")) {
        drawGraph();
    }
}

function drawGraph() {
    const trace = {
        x: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
        y: [25, 16, 9, 4, 1, 0, 1, 4, 9, 16, 25],
        type: 'scatter',
        line: {color: '#00f2ff'}
    };
    Plotly.newPlot('graph-box', [trace], {
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        font: {color: '#fff'}
    });
}

// 3. Озвучка текста (Text-to-Speech)
function speakResult() {
    const text = resultBox.innerText;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'ru-RU';
    window.speechSynthesis.speak(speech);
}