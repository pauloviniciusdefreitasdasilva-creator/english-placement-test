/**
 * Heuristic Natural Language Processing (NLP) Writing Evaluator Engine
 */
const WritingEngine = {
    // Basic connectors for coherence check
    CONNECTORS: ['however', 'therefore', 'although', 'because', 'furthermore', 'moreover', 'in addition', 'for example', 'on the other hand', 'besides', 'thus', 'consequently'],
    
    // Common typo triggers for spell warning
    COMMON_TYPOS: ['teh', 'receive', 'seperate', 'definately', 'until', 'occured', 'tomorow', 'adress', 'goverment'],

    /**
     * Perform AI heuristic evaluation on user submission
     */
    analyzeSubmission(text, minWords, targetLevel) {
        const words = text.trim().split(/\s+/).filter(w => w.length > 0);
        const wordCount = words.length;

        if (wordCount === 0) {
            return { score: 0, level: 'A0', feedback: 'No input provided.' };
        }

        // 1. Length Metric
        const lengthScore = Math.min(100, Math.round((wordCount / minWords) * 70));

        // 2. Lexical Diversity (Type-Token Ratio TTR)
        const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z]/g, '')));
        const ttr = uniqueWords.size / wordCount;
        const vocabScore = Math.min(100, Math.round(ttr * 120));

        // 3. Sentence Complexity
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const avgSentenceLength = wordCount / Math.max(1, sentences.length);
        const complexityScore = avgSentenceLength > 12 ? 85 : (avgSentenceLength > 7 ? 65 : 40);

        // 4. Coherence (Connector Density)
        const lowerText = text.toLowerCase();
        let connectorCount = 0;
        this.CONNECTORS.forEach(c => {
            if (lowerText.includes(c)) connectorCount++;
        });
        const coherenceScore = Math.min(100, 40 + (connectorCount * 15));

        // 5. Spelling/Typo heuristic
        let typoCount = 0;
        this.COMMON_TYPOS.forEach(t => {
            if (lowerText.includes(t)) typoCount++;
        });
        const spellingScore = Math.max(20, 100 - (typoCount * 20));

        // Weighted Section Score
        const aggregateScore = Math.round(
            (lengthScore * 0.25) +
            (vocabScore * 0.25) +
            (complexityScore * 0.20) +
            (coherenceScore * 0.15) +
            (spellingScore * 0.15)
        );

        const assessedLevel = ScoringEngine.scoreToCEFR(aggregateScore);

        return {
            score: aggregateScore,
            level: assessedLevel,
            wordCount,
            ttr: ttr.toFixed(2),
            avgSentenceLength: avgSentenceLength.toFixed(1),
            hasTypos: typoCount > 0,
            feedback: `Word count: ${wordCount}. Diversity TTR: ${(ttr*100).toFixed(0)}%. Used ${connectorCount} connective transition(s).`
        };
    },

    /**
     * Live spell & typo checker for warning banner
     */
    checkForWarnings(text) {
        const lower = text.toLowerCase();
        return this.COMMON_TYPOS.some(typo => lower.includes(typo));
    }
};