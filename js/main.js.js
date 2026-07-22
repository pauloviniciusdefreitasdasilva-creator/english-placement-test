/**
 * Core Application Controller & State Engine
 */
document.addEventListener('DOMContentLoaded', () => {
    // State Model
    const appState = {
        student: { name: '', email: '' },
        currentScreen: 'screen-welcome', // screen-welcome, screen-vocabulary, screen-grammar, screen-writing, screen-speaking, screen-processing, screen-results
        timerStart: 0,
        elapsedSeconds: 0,
        timerInterval: null,

        // Test Answers & Increments
        vocabIndex: 0,
        vocabAnswers: [],

        grammarIndex: 0,
        grammarAnswers: [],

        writingIndex: 0,
        writingAnswers: [],

        speakingIndex: 0,
        speakingAnswers: [],

        // Final Evaluated Diagnostics
        finalReport: null
    };

    // DOM Elements
    const screens = document.querySelectorAll('.screen');
    const globalProgressBar = document.getElementById('global-progress-bar');
    const globalProgressFill = document.getElementById('global-progress-fill');
    const timerDisplay = document.getElementById('timer-display');
    const testTimerBox = document.getElementById('test-timer');

    // Initialize Theme
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
    });

    // Check LocalStorage Resume
    const savedSession = localStorage.getItem('EPT_SESSION_DATA');
    if (savedSession) {
        try {
            const parsed = JSON.parse(savedSession);
            document.getElementById('resume-banner').classList.remove('hidden');
            document.getElementById('resume-date').textContent = new Date(parsed.timestamp).toLocaleTimeString();

            document.getElementById('btn-resume').addEventListener('click', () => {
                Object.assign(appState, parsed.state);
                document.getElementById('student-name').value = appState.student.name;
                document.getElementById('student-email').value = appState.student.email;
                switchScreen(appState.currentScreen);
                startTimer();
            });

            document.getElementById('btn-discard').addEventListener('click', () => {
                localStorage.removeItem('EPT_SESSION_DATA');
                document.getElementById('resume-banner').classList.add('hidden');
            });
        } catch (e) {
            console.error('Session restore failed:', e);
        }
    }

    // Login Form Start
    const studentForm = document.getElementById('student-form');
    studentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        appState.student.name = document.getElementById('student-name').value;
        appState.student.email = document.getElementById('student-email').value;

        startTimer();
        switchScreen('screen-vocabulary');
        loadVocabQuestion();
    });

    // Navigation / Screen Switcher
    function switchScreen(screenId) {
        appState.currentScreen = screenId;
        screens.forEach(s => s.classList.add('hidden'));
        document.getElementById(screenId).classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update Progress
        updateGlobalProgress();
        saveStateToLocalStorage();
    }

    function startTimer() {
        if (appState.timerInterval) return;
        testTimerBox.classList.remove('hidden');
        appState.timerStart = Date.now() - (appState.elapsedSeconds * 1000);
        appState.timerInterval = setInterval(() => {
            appState.elapsedSeconds = Math.floor((Date.now() - appState.timerStart) / 1000);
            const m = String(Math.floor(appState.elapsedSeconds / 60)).padStart(2, '0');
            const s = String(appState.elapsedSeconds % 60).padStart(2, '0');
            timerDisplay.textContent = `${m}:${s}`;
        }, 1000);
    }

    function updateGlobalProgress() {
        globalProgressBar.classList.remove('hidden');
        let totalProgress = 0;

        if (appState.currentScreen === 'screen-vocabulary') {
            totalProgress = (appState.vocabIndex / 40) * 25;
        } else if (appState.currentScreen === 'screen-grammar') {
            totalProgress = 25 + ((appState.grammarIndex / 40) * 25);
        } else if (appState.currentScreen === 'screen-writing') {
            totalProgress = 50 + ((appState.writingIndex / 5) * 25);
        } else if (appState.currentScreen === 'screen-speaking') {
            totalProgress = 75 + ((appState.speakingIndex / 10) * 25);
        } else if (appState.currentScreen === 'screen-results') {
            totalProgress = 100;
        }

        globalProgressFill.style.width = `${totalProgress}%`;
    }

    function saveStateToLocalStorage() {
        localStorage.setItem('EPT_SESSION_DATA', JSON.stringify({
            timestamp: Date.now(),
            state: appState
        }));
    }

    // =========================================================================
    // SECTION 1: VOCABULARY RUNNER
    // =========================================================================
    const btnNextVocab = document.getElementById('btn-next-vocab');
    let selectedVocabOption = null;

    function loadVocabQuestion() {
        const q = QUESTION_BANK.vocabulary[appState.vocabIndex];
        selectedVocabOption = null;
        btnNextVocab.disabled = true;

        document.getElementById('vocab-counter').textContent = `Question ${appState.vocabIndex + 1} of 40`;
        document.getElementById('vocab-cefr-tag').textContent = `CEFR: ${q.level}`;
        document.getElementById('vocab-progress-fill').style.width = `${((appState.vocabIndex + 1) / 40) * 100}%`;

        const container = document.getElementById('vocab-question-container');
        container.innerHTML = `
            <div class="question-card-body">
                <p class="question-text">${q.prompt}</p>
                <div class="options-grid">
                    ${q.options.map((opt, idx) => `
                        <button class="option-btn" data-idx="${idx}">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;

        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedVocabOption = parseInt(btn.getAttribute('data-idx'));
                btnNextVocab.disabled = false;
            });
        });
    }

    btnNextVocab.addEventListener('click', () => {
        const q = QUESTION_BANK.vocabulary[appState.vocabIndex];
        const isCorrect = selectedVocabOption === q.answer;
        const confidence = parseInt(document.querySelector('input[name="vocab-conf"]:checked').value);

        appState.vocabAnswers.push({
            questionId: q.id,
            isCorrect,
            points: isCorrect ? q.points : 0,
            maxPoints: q.points,
            confidence
        });

        appState.vocabIndex++;
        if (appState.vocabIndex < 40) {
            loadVocabQuestion();
        } else {
            switchScreen('screen-grammar');
            loadGrammarQuestion();
        }
    });

    // =========================================================================
    // SECTION 2: GRAMMAR RUNNER
    // =========================================================================
    const btnNextGrammar = document.getElementById('btn-next-grammar');
    let selectedGrammarOption = null;

    function loadGrammarQuestion() {
        const q = QUESTION_BANK.grammar[appState.grammarIndex];
        selectedGrammarOption = null;
        btnNextGrammar.disabled = true;

        document.getElementById('grammar-counter').textContent = `Question ${appState.grammarIndex + 1} of 40`;
        document.getElementById('grammar-cefr-tag').textContent = `CEFR: ${q.level}`;
        document.getElementById('grammar-progress-fill').style.width = `${((appState.grammarIndex + 1) / 40) * 100}%`;

        const container = document.getElementById('grammar-question-container');
        container.innerHTML = `
            <div class="question-card-body">
                <p class="question-text">${q.prompt}</p>
                <div class="options-grid">
                    ${q.options.map((opt, idx) => `
                        <button class="option-btn" data-idx="${idx}">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;

        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedGrammarOption = parseInt(btn.getAttribute('data-idx'));
                btnNextGrammar.disabled = false;
            });
        });
    }

    btnNextGrammar.addEventListener('click', () => {
        const q = QUESTION_BANK.grammar[appState.grammarIndex];
        const isCorrect = selectedGrammarOption === q.answer;
        const confidence = parseInt(document.querySelector('input[name="grammar-conf"]:checked').value);

        appState.grammarAnswers.push({
            questionId: q.id,
            isCorrect,
            points: isCorrect ? q.points : 0,
            maxPoints: q.points,
            confidence
        });

        appState.grammarIndex++;
        if (appState.grammarIndex < 40) {
            loadGrammarQuestion();
        } else {
            switchScreen('screen-writing');
            loadWritingPrompt();
        }
    });

    // =========================================================================
    // SECTION 3: WRITING RUNNER
    // =========================================================================
    const writingInput = document.getElementById('writing-input');
    const wordCountBadge = document.getElementById('word-count-badge');
    const spellWarning = document.getElementById('spell-warning');
    const btnNextWriting = document.getElementById('btn-next-writing');

    function loadWritingPrompt() {
        const p = QUESTION_BANK.writing[appState.writingIndex];
        document.getElementById('writing-counter').textContent = `Prompt ${appState.writingIndex + 1} of 5`;
        document.getElementById('writing-cefr-tag').textContent = `CEFR: ${p.level}`;
        document.getElementById('writing-progress-fill').style.width = `${((appState.writingIndex + 1) / 5) * 100}%`;

        document.getElementById('writing-prompt-title').textContent = p.title;
        document.getElementById('writing-prompt-text').textContent = p.text;
        document.getElementById('writing-prompt-min').textContent = `Minimum words required: ${p.minWords}`;

        writingInput.value = '';
        wordCountBadge.textContent = 'Words: 0';
        btnNextWriting.disabled = true;
        spellWarning.classList.add('hidden');
    }

    writingInput.addEventListener('input', () => {
        const p = QUESTION_BANK.writing[appState.writingIndex];
        const text = writingInput.value;
        const words = text.trim().split(/\s+/).filter(w => w.length > 0);
        wordCountBadge.textContent = `Words: ${words.length}`;

        btnNextWriting.disabled = words.length < p.minWords;

        if (WritingEngine.checkForWarnings(text)) {
            spellWarning.classList.remove('hidden');
        } else {
            spellWarning.classList.add('hidden');
        }
    });

    btnNextWriting.addEventListener('click', () => {
        const p = QUESTION_BANK.writing[appState.writingIndex];
        const text = writingInput.value;
        const analysis = WritingEngine.analyzeSubmission(text, p.minWords, p.level);

        appState.writingAnswers.push({
            promptId: p.id,
            text,
            analysis
        });

        appState.writingIndex++;
        if (appState.writingIndex < 5) {
            loadWritingPrompt();
        } else {
            switchScreen('screen-speaking');
            initSpeakingSection();
        }
    });

    // =========================================================================
    // SECTION 4: SPEAKING RUNNER
    // =========================================================================
    const btnStartRecord = document.getElementById('btn-start-record');
    const btnStopRecord = document.getElementById('btn-stop-record');
    const btnNextSpeaking = document.getElementById('btn-next-speaking');
    const prepTimerDisplay = document.getElementById('prep-timer-display');
    const transcriptPreview = document.getElementById('speaking-transcript-preview');
    let prepTimerInterval = null;

    function initSpeakingSection() {
        SpeakingEngine.init(
            (liveTranscript) => {
                transcriptPreview.textContent = liveTranscript || 'Listening...';
            },
            (err) => {
                console.error('Speech error:', err);
            }
        );
        loadSpeakingPrompt();
    }

    function loadSpeakingPrompt() {
        const p = QUESTION_BANK.speaking[appState.speakingIndex];
        document.getElementById('speaking-counter').textContent = `Task ${appState.speakingIndex + 1} of 10`;
        document.getElementById('speaking-cefr-tag').textContent = `CEFR: ${p.level}`;
        document.getElementById('speaking-progress-fill').style.width = `${((appState.speakingIndex + 1) / 10) * 100}%`;

        document.getElementById('speaking-prompt-title').textContent = p.title;
        document.getElementById('speaking-prompt-text').textContent = p.text;

        transcriptPreview.textContent = 'Transcript output will appear here as you speak...';
        btnNextSpeaking.disabled = true;

        // Prep Timer
        let prepLeft = p.prepSec;
        prepTimerDisplay.textContent = `00:${String(prepLeft).padStart(2, '0')}`;
        btnStartRecord.disabled = true;

        if (prepTimerInterval) clearInterval(prepTimerInterval);
        prepTimerInterval = setInterval(() => {
            prepLeft--;
            prepTimerDisplay.textContent = `00:${String(prepLeft).padStart(2, '0')}`;
            if (prepLeft <= 0) {
                clearInterval(prepTimerInterval);
                btnStartRecord.disabled = false;
                document.getElementById('recording-status').textContent = 'Preparation time over. You may record now.';
            }
        }, 1000);
    }

    document.getElementById('btn-play-prompt-tts').addEventListener('click', () => {
        const p = QUESTION_BANK.speaking[appState.speakingIndex];
        SpeakingEngine.speakPrompt(p.text);
    });

    btnStartRecord.addEventListener('click', () => {
        btnStartRecord.classList.add('hidden');
        btnStopRecord.classList.remove('hidden');
        document.getElementById('recording-status').textContent = '🎙️ Recording active... Speak clearly into your microphone.';
        SpeakingEngine.startRecording();
    });

    btnStopRecord.addEventListener('click', async () => {
        btnStopRecord.classList.add('hidden');
        btnStartRecord.classList.remove('hidden');
        btnStartRecord.disabled = true;

        const finalTranscript = await SpeakingEngine.stopRecording();
        document.getElementById('recording-status').textContent = 'Recording complete.';
        btnNextSpeaking.disabled = false;

        const duration = 20; // Avg estimated task duration in seconds
        const analysis = SpeakingEngine.analyzeSpeaking(finalTranscript, duration);

        appState.speakingAnswers[appState.speakingIndex] = {
            taskId: QUESTION_BANK.speaking[appState.speakingIndex].id,
            transcript: finalTranscript,
            analysis
        };
    });

    btnNextSpeaking.addEventListener('click', () => {
        appState.speakingIndex++;
        if (appState.speakingIndex < 10) {
            loadSpeakingPrompt();
        } else {
            runFinalDiagnostics();
        }
    });

    // =========================================================================
    // FINAL ASSESSMENT PROCESSING & DASHBOARD
    // =========================================================================
    function runFinalDiagnostics() {
        if (appState.timerInterval) clearInterval(appState.timerInterval);
        switchScreen('screen-processing');

        // Step-by-step progress simulation
        let step = 1;
        const interval = setInterval(() => {
            document.querySelectorAll('.proc-step').forEach(s => s.classList.remove('active'));
            const elem = document.getElementById(`proc-step-${step}`);
            if (elem) elem.classList.add('active');

            step++;
            if (step > 5) {
                clearInterval(interval);
                compileResults();
            }
        }, 600);
    }

    function compileResults() {
        // Calculate raw percentages
        const vocabScore = Math.round((appState.vocabAnswers.reduce((a, b) => a + b.points, 0) / 120) * 100);
        const grammarScore = Math.round((appState.grammarAnswers.reduce((a, b) => a + b.points, 0) / 120) * 100);

        const avgWritingScore = appState.writingAnswers.length > 0
            ? Math.round(appState.writingAnswers.reduce((a, b) => a + b.analysis.score, 0) / appState.writingAnswers.length)
            : 50;

        const avgSpeakingScore = appState.speakingAnswers.length > 0
            ? Math.round(appState.speakingAnswers.reduce((a, b) => a + (b.analysis ? b.analysis.score : 50), 0) / appState.speakingAnswers.length)
            : 50;

        const rawResults = {
            vocabulary: { score: Math.min(100, Math.max(0, vocabScore)) },
            grammar: { score: Math.min(100, Math.max(0, grammarScore)) },
            writing: { score: Math.min(100, Math.max(0, avgWritingScore)) },
            speaking: { score: Math.min(100, Math.max(0, avgSpeakingScore)) }
        };

        appState.finalReport = ScoringEngine.evaluateOverall(rawResults);

        // Render Dashboard
        const mins = Math.floor(appState.elapsedSeconds / 60);
        const secs = appState.elapsedSeconds % 60;
        const durationStr = `${mins}m ${secs}s`;

        UIController.displayResults(appState.finalReport, {
            name: appState.student.name || 'Anonymous Student',
            duration: durationStr
        });

        switchScreen('screen-results');
        localStorage.removeItem('EPT_SESSION_DATA'); // Clean session upon completion
    }

    // Modal Events
    document.getElementById('btn-view-teacher-report').addEventListener('click', () => {
        UIController.populateTeacherReport(appState.finalReport, {
            name: appState.student.name,
            duration: `${Math.floor(appState.elapsedSeconds / 60)}m`
        });
        document.getElementById('modal-teacher-report').classList.remove('hidden');
    });

    document.getElementById('btn-close-tr').addEventListener('click', () => {
        document.getElementById('modal-teacher-report').classList.add('hidden');
    });

    document.getElementById('btn-view-certificate').addEventListener('click', () => {
        UIController.populateCertificate(appState.finalReport, {
            name: appState.student.name
        });
        document.getElementById('modal-certificate').classList.remove('hidden');
    });

    document.getElementById('btn-close-cert').addEventListener('click', () => {
        document.getElementById('modal-certificate').classList.add('hidden');
    });

    // JSON Export
    document.getElementById('btn-export-json').addEventListener('click', () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `EPT_Report_${appState.student.name.replace(/\s+/g, '_')}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    });

    // Print / PDF Export
    document.getElementById('btn-export-pdf').addEventListener('click', () => {
        window.print();
    });
});