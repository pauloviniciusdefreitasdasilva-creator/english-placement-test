/**
 * Scoring & CEFR Diagnostics Engine
 */
const ScoringEngine = {
    WEIGHTS: {
        vocabulary: 0.30,
        grammar: 0.35,
        writing: 0.20,
        speaking: 0.15
    },

    /**
     * Map a 0-100 score to a standard CEFR band.
     */
    scoreToCEFR(score) {
        if (score <= 15) return 'A0';
        if (score <= 35) return 'A1';
        if (score <= 55) return 'A2';
        if (score <= 75) return 'B1';
        return 'B2';
    },

    /**
     * Estimate active vocabulary size based on vocabulary performance.
     */
    estimateVocabSize(vocabScore) {
        // Linear-exponential approximation (A0: ~500 -> B2: ~5000+)
        return Math.round(300 + (vocabScore / 100) * 4700);
    },

    /**
     * Comprehensive Diagnostic Evaluator
     */
    evaluateOverall(results) {
        const vScore = results.vocabulary.score; // 0-100
        const gScore = results.grammar.score;    // 0-100
        const wScore = results.writing.score;    // 0-100
        const sScore = results.speaking.score;   // 0-100

        const weightedTotal = Math.round(
            (vScore * this.WEIGHTS.vocabulary) +
            (gScore * this.WEIGHTS.grammar) +
            (wScore * this.WEIGHTS.writing) +
            (sScore * this.WEIGHTS.speaking)
        );

        const overallCEFR = this.scoreToCEFR(weightedTotal);

        return {
            overallScore: weightedTotal,
            overallCEFR,
            skills: {
                vocabulary: { score: vScore, level: this.scoreToCEFR(vScore) },
                grammar: { score: gScore, level: this.scoreToCEFR(gScore) },
                writing: { score: wScore, level: this.scoreToCEFR(wScore) },
                speaking: { score: sScore, level: this.scoreToCEFR(sScore) }
            },
            estimatedVocabSize: this.estimateVocabSize(vScore),
            grammarMastery: Math.round(gScore),
            strengths: this.extractStrengths(vScore, gScore, wScore, sScore),
            weaknesses: this.extractWeaknesses(vScore, gScore, wScore, sScore),
            studyPlan: this.generateStudyPlan(overallCEFR),
            badges: this.awardBadges(weightedTotal, vScore, gScore, wScore, sScore)
        };
    },

    extractStrengths(v, g, w, s) {
        const list = [];
        if (v >= 60) list.push('Strong lexical range and contextual word choice.');
        if (g >= 60) list.push('Solid grasp of structural syntax and tense coordination.');
        if (w >= 60) list.push('Coherent text structure and effective sentence complexity in writing.');
        if (s >= 60) list.push('Fluent spoken output with minimal hesitation.');
        if (list.length === 0) list.push('Demonstrated fundamental comprehension in baseline prompts.');
        return list;
    },

    extractWeaknesses(v, g, w, s) {
        const list = [];
        if (v < 60) list.push('Needs expansion of B1/B2 academic and idiomatic vocabulary.');
        if (g < 60) list.push('Grammatical accuracy drops on complex structures (conditionals, reported speech).');
        if (w < 60) list.push('Writing requires richer connective devices and expanded lexical diversity.');
        if (s < 60) list.push('Spoken delivery shows hesitation; needs practice with sentence flow.');
        if (list.length === 0) list.push('Minor refinement needed on higher-level stylistic nuances.');
        return list;
    },

    generateStudyPlan(cefr) {
        const plans = {
            'A0': [
                { title: 'Core Vocabulary Builder', desc: 'Focus on top 500 essential nouns and daily verbs.' },
                { title: 'Present Simple Mastery', desc: 'Practice sentence construction using "to be" and simple present.' }
            ],
            'A1': [
                { title: 'Daily Life Fluency', desc: 'Study prepositions of place/time and basic transaction phrases.' },
                { title: 'Past Simple Intro', desc: 'Learn common irregular past tense verbs.' }
            ],
            'A2': [
                { title: 'Complex Tenses', desc: 'Master Present Continuous vs Past Simple distinctions.' },
                { title: 'Paragraph Writing', desc: 'Practice writing short essays with basic conjunctions (because, but).' }
            ],
            'B1': [
                { title: 'Conditionals & Modals', desc: 'Focus on 1st/2nd conditionals and modal verbs of deduction.' },
                { title: 'Spoken Argumentation', desc: 'Practice structuring 2-minute spoken opinion presentations.' }
            ],
            'B2': [
                { title: 'Advanced Syntax', desc: 'Master mixed conditionals, inversion, and reported speech.' },
                { title: 'Academic Writing & Idioms', desc: 'Refine formal tone and register in professional emails and essays.' }
            ]
        };
        return plans[cefr] || plans['B1'];
    },

    awardBadges(total, v, g, w, s) {
        const badges = [];
        if (total >= 76) badges.push({ icon: '🏆', title: 'Upper-Intermediate Scholar' });
        if (v >= 70) badges.push({ icon: '📖', title: 'Lexical Master' });
        if (g >= 70) badges.push({ icon: '⚡', title: 'Grammar Architect' });
        if (w >= 70) badges.push({ icon: '✍️', title: 'Fluent Wordsmith' });
        if (s >= 70) badges.push({ icon: '🎙️', title: 'Eloquence Badge' });
        if (badges.length === 0) badges.push({ icon: '🌱', title: 'Determined Learner' });
        return badges;
    }
};