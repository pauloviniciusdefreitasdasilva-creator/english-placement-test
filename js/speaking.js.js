/**
 * Web Speech API Speaking Assessor Engine
 */
const SpeakingEngine = {
    recognition: null,
    synthesis: window.speechSynthesis,
    isListening: false,
    currentTranscript: '',
    speechStartTime: 0,
    speechEndTime: 0,

    init(onResultCallback, onErrorCallback) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn('Web Speech API Recognition not natively supported in this browser.');
            return false;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        this.recognition.onresult = (event) => {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                transcript += event.results[i][0].transcript;
            }
            this.currentTranscript = transcript;
            if (onResultCallback) onResultCallback(transcript);
        };

        this.recognition.onerror = (event) => {
            if (onErrorCallback) onErrorCallback(event.error);
        };

        return true;
    },

    startRecording() {
        if (!this.recognition) return;
        this.currentTranscript = '';
        this.speechStartTime = Date.now();
        this.isListening = true;
        try {
            this.recognition.start();
        } catch (e) {
            console.error('Recognition start error:', e);
        }
    },

    stopRecording() {
        return new Promise((resolve) => {
            if (!this.recognition || !this.isListening) {
                resolve(this.currentTranscript);
                return;
            }
            this.speechEndTime = Date.now();
            this.isListening = false;
            this.recognition.stop();
            resolve(this.currentTranscript);
        });
    },

    speakPrompt(text) {
        if (!this.synthesis) return;
        this.synthesis.cancel(); // Stop ongoing speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.lang = 'en-US';
        this.synthesis.speak(utterance);
    },

    /**
     * Acoustic & Lexical Fluency Analyzer
     */
    analyzeSpeaking(transcript, durationSeconds) {
        const words = transcript.trim().split(/\s+/).filter(w => w.length > 0);
        const wordCount = words.length;

        if (wordCount === 0) {
            return { score: 10, level: 'A0', wpm: 0, feedback: 'No spoken output detected.' };
        }

        // Words per minute calculation
        const minutes = Math.max(0.1, durationSeconds / 60);
        const wpm = Math.round(wordCount / minutes);

        // Standard English conversational WPM ranges from 110-150 WPM
        let fluencyScore = 0;
        if (wpm >= 100) fluencyScore = 90;
        else if (wpm >= 70) fluencyScore = 75;
        else if (wpm >= 40) fluencyScore = 55;
        else fluencyScore = 35;

        // Vocabulary richness in speech
        const uniqueWords = new Set(words.map(w => w.toLowerCase()));
        const lexicalRichness = Math.min(100, Math.round((uniqueWords.size / wordCount) * 100));

        const score = Math.round((fluencyScore * 0.6) + (lexicalRichness * 0.4));
        const level = ScoringEngine.scoreToCEFR(score);

        return {
            score,
            level,
            wpm,
            wordCount,
            feedback: `Estimated rate: ${wpm} WPM. Captured ${wordCount} words.`
        };
    }
};