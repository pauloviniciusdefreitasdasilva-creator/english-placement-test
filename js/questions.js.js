/**
 * Data store for Vocabulary, Grammar, Writing, and Speaking test items.
 */
const QUESTION_BANK = {
    // =========================================================================
    // VOCABULARY (40 Questions total: 8 per CEFR level A0 -> B2)
    // =========================================================================
    vocabulary: [
        // A0 Level
        { id: 'v1', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Select the correct word for the image/concept: "A place where you live."', options: ['House', 'Car', 'Apple', 'Book'], answer: 0, points: 1, explanation: '"House" is a building where people live.' },
        { id: 'v2', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Which word is a color?', options: ['Dog', 'Red', 'Run', 'Table'], answer: 1, points: 1, explanation: '"Red" is a primary color.' },
        { id: 'v3', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Choose the opposite of "Big":', options: ['Tall', 'Small', 'Heavy', 'Fast'], answer: 1, points: 1, explanation: 'The antonym of big is small.' },
        { id: 'v4', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Select the day of the week:', options: ['Monday', 'March', 'Morning', 'Milk'], answer: 0, points: 1, explanation: 'Monday is the first working day of the week.' },
        { id: 'v5', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'What do you use to write?', options: ['Chair', 'Pen', 'Shoe', 'Water'], answer: 1, points: 1, explanation: 'A pen is an instrument used for writing.' },
        { id: 'v6', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Choose the correct synonym for "Happy":', options: ['Sad', 'Glad', 'Angry', 'Tired'], answer: 1, points: 1, explanation: '"Glad" means feeling pleasure or happiness.' },
        { id: 'v7', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Which item is a drink?', options: ['Bread', 'Water', 'Shirt', 'Clock'], answer: 1, points: 1, explanation: 'Water is a beverage.' },
        { id: 'v8', level: 'A0', category: 'Daily Life', type: 'mc', prompt: 'Complete: "I eat ____ for breakfast."', options: ['Food', 'Sleep', 'Night', 'Paper'], answer: 0, points: 1, explanation: 'Food is consumed during meals.' },

        // A1 Level
        { id: 'v9', level: 'A1', category: 'Context Vocabulary', type: 'mc', prompt: 'Choose the word for a person who teaches students:', options: ['Doctor', 'Teacher', 'Driver', 'Baker'], answer: 1, points: 2, explanation: 'A teacher instructs students in a school.' },
        { id: 'v10', level: 'A1', category: 'Context Vocabulary', type: 'mc', prompt: 'Where do you buy medicine?', options: ['Library', 'Pharmacy', 'Bakery', 'Airport'], answer: 1, points: 2, explanation: 'A pharmacy (or chemist) sells pharmaceutical drugs.' },
        { id: 'v11', level: 'A1', category: 'Opposites', type: 'mc', prompt: 'What is the opposite of "Expensive"?', options: ['Cheap', 'Rich', 'New', 'Heavy'], answer: 0, points: 2, explanation: 'Cheap means costing little money.' },
        { id: 'v12', level: 'A1', category: 'Context Vocabulary', type: 'mc', prompt: 'Complete: "Please ____ the door when you leave."', options: ['Close', 'Listen', 'Fly', 'Speak'], answer: 0, points: 2, explanation: 'You close a door to shut an entrance.' },
        { id: 'v13', level: 'A1', category: 'Synonyms', type: 'mc', prompt: 'Select the synonym for "Fast":', options: ['Slow', 'Quick', 'Late', 'Quiet'], answer: 1, points: 2, explanation: 'Quick and fast both describe high speed.' },
        { id: 'v14', level: 'A1', category: 'Daily Life', type: 'mc', prompt: 'Which vehicle travels on water?', options: ['Train', 'Ship', 'Bicycle', 'Bus'], answer: 1, points: 2, explanation: 'A ship navigates water bodies.' },
        { id: 'v15', level: 'A1', category: 'Context Vocabulary', type: 'mc', prompt: 'What do you wear on your feet?', options: ['Hat', 'Socks', 'Gloves', 'Scarf'], answer: 1, points: 2, explanation: 'Socks are worn on feet.' },
        { id: 'v16', level: 'A1', category: 'Daily Life', type: 'mc', prompt: 'The month after June is:', options: ['May', 'July', 'August', 'September'], answer: 1, points: 2, explanation: 'July immediately follows June.' },

        // A2 Level
        { id: 'v17', level: 'A2', category: 'Context Vocabulary', type: 'mc', prompt: 'Choose the word that means "a journey made by air":', options: ['Flight', 'Cruise', 'Drive', 'Hike'], answer: 0, points: 3, explanation: 'A flight refers to travel in an aircraft.' },
        { id: 'v18', level: 'A2', category: 'Synonyms', type: 'mc', prompt: 'Select the best synonym for "Difficult":', options: ['Simple', 'Hard', 'Easy', 'Clear'], answer: 1, points: 3, explanation: 'Hard is synonymous with difficult.' },
        { id: 'v19', level: 'A2', category: 'Opposites', type: 'mc', prompt: 'Choose the opposite of "Polite":', options: ['Kind', 'Rude', 'Calm', 'Honest'], answer: 1, points: 3, explanation: 'Rude means showing a lack of respect.' },
        { id: 'v20', level: 'A2', category: 'Daily Life', type: 'mc', prompt: 'A document required to travel to another country:', options: ['Ticket', 'Passport', 'Receipt', 'License'], answer: 1, points: 3, explanation: 'A passport verifies nationality for international travel.' },
        { id: 'v21', level: 'A2', category: 'Context Vocabulary', type: 'mc', prompt: 'Complete: "The museum has an impressive ____ of art."', options: ['Collection', 'Crowd', 'Gathering', 'Group'], answer: 0, points: 3, explanation: 'A collection is an accumulated set of works.' },
        { id: 'v22', level: 'A2', category: 'Daily Life', type: 'mc', prompt: 'Which word describes weather with a lot of wind?', options: ['Breezy', 'Stormy', 'Windy', 'Freezing'], answer: 2, points: 3, explanation: 'Windy explicitly describes high air currents.' },
        { id: 'v23', level: 'A2', category: 'Synonyms', type: 'mc', prompt: 'Synonym for "Huge":', options: ['Tiny', 'Enormous', 'Narrow', 'Short'], answer: 1, points: 3, explanation: 'Enormous means extremely large.' },
        { id: 'v24', level: 'A2', category: 'Context Vocabulary', type: 'mc', prompt: 'If a restaurant is full, you should make a ____.', options: ['Order', 'Reservation', 'Bill', 'Discount'], answer: 1, points: 3, explanation: 'A reservation books a table in advance.' },

        // B1 Level
        { id: 'v25', level: 'B1', category: 'Work & Environment', type: 'mc', prompt: 'Which term means "money received regularly for work"?', options: ['Fee', 'Salary', 'Debt', 'Tax'], answer: 1, points: 4, explanation: 'Salary is fixed periodic payment for employment.' },
        { id: 'v26', level: 'B1', category: 'Synonyms', type: 'mc', prompt: 'Choose the word closest in meaning to "Reluctant":', options: ['Eager', 'Unwilling', 'Decisive', 'Prompt'], answer: 1, points: 4, explanation: 'Reluctant means hesitant or unwilling.' },
        { id: 'v27', level: 'B1', category: 'Context Vocabulary', type: 'mc', prompt: 'Complete: "She decided to ____ from her position after ten years."', options: ['Resign', 'Fire', 'Hire', 'Promote'], answer: 0, points: 4, explanation: 'Resign means to voluntarily leave a job.' },
        { id: 'v28', level: 'B1', category: 'Opposites', type: 'mc', prompt: 'What is the opposite of "Mandatory"?', options: ['Compulsory', 'Optional', 'Essential', 'Required'], answer: 1, points: 4, explanation: 'Optional means left to choice, unlike mandatory.' },
        { id: 'v29', level: 'B1', category: 'Abstract Concepts', type: 'mc', prompt: 'Select the term for "a prediction about the weather":', options: ['Forecast', 'Broadcast', 'Estimate', 'Outline'], answer: 0, points: 4, explanation: 'A forecast predicts future atmospheric conditions.' },
        { id: 'v30', level: 'B1', category: 'Context Vocabulary', type: 'mc', prompt: 'The company plans to ____ its operations into Asia.', options: ['Expand', 'Extend', 'Prolong', 'Enlarge'], answer: 0, points: 4, explanation: 'Expand is used when business activities increase in scope.' },
        { id: 'v31', level: 'B1', category: 'Synonyms', type: 'mc', prompt: 'Synonym for "Accurate":', options: ['Vague', 'Precise', 'Rough', 'Approximate'], answer: 1, points: 4, explanation: 'Precise means exact and accurate.' },
        { id: 'v32', level: 'B1', category: 'Workplace', type: 'mc', prompt: 'A person applying for a job is an ____.', options: ['Employer', 'Applicant', 'Executive', 'Inspector'], answer: 1, points: 4, explanation: 'An applicant formally submits a job application.' },

        // B2 Level
        { id: 'v33', level: 'B2', category: 'Academic Vocabulary', type: 'mc', prompt: 'Choose the word closest in meaning to "Pragmatic":', options: ['Idealistic', 'Practical', 'Theoretical', 'Irrational'], answer: 1, points: 5, explanation: 'Pragmatic relates to practical considerations rather than theory.' },
        { id: 'v34', level: 'B2', category: 'Context Vocabulary', type: 'mc', prompt: 'The new policy caused ____ debate among board members.', options: ['Fierce', 'Incessant', 'Unanimous', 'Subtle'], answer: 0, points: 5, explanation: '"Fierce debate" is a strong natural collocation for intense disagreement.' },
        { id: 'v35', level: 'B2', category: 'Opposites', type: 'mc', prompt: 'Opposite of "Ambiguous":', options: ['Vague', 'Clear', 'Obscure', 'Dubious'], answer: 1, points: 5, explanation: 'Ambiguous means open to multiple interpretations; clear means explicit.' },
        { id: 'v36', level: 'B2', category: 'Academic Vocabulary', type: 'mc', prompt: 'Select the word meaning "to make an issue less severe":', options: ['Aggravate', 'Mitigate', 'Instigate', 'Exacerbate'], answer: 1, points: 5, explanation: 'Mitigate means to make less severe, serious, or painful.' },
        { id: 'v37', level: 'B2', category: 'Idioms & Collocations', type: 'mc', prompt: 'Complete: "Her speech made a ____ impression on the audience."', options: ['Lasting', 'Durable', 'Permanent', 'Constant'], answer: 0, points: 5, explanation: '"Lasting impression" is the correct idiomatic phrase.' },
        { id: 'v38', level: 'B2', category: 'Academic Vocabulary', type: 'mc', prompt: 'The results were ____ with the research hypothesis.', options: ['Consistent', 'Coherent', 'Compliant', 'Congruent'], answer: 0, points: 5, explanation: '"Consistent with" is the standard academic construction.' },
        { id: 'v39', level: 'B2', category: 'Synonyms', type: 'mc', prompt: 'Choose the synonym for "Ubiquitous":', options: ['Rare', 'Omnipresent', 'Unique', 'Localized'], answer: 1, points: 5, explanation: 'Ubiquitous means present, appearing, or found everywhere.' },
        { id: 'v40', level: 'B2', category: 'Advanced Context', type: 'mc', prompt: 'He showed great ____ in handling the complex crisis.', options: ['Acumen', 'Ignorance', 'Negligence', 'Apathy'], answer: 0, points: 5, explanation: 'Acumen means the ability to make good judgments and quick decisions.' }
    ],

    // =========================================================================
    // GRAMMAR (40 Questions total: 8 per CEFR level A0 -> B2)
    // =========================================================================
    grammar: [
        // A0 Level
        { id: 'g1', level: 'A0', topic: 'to be', type: 'mc', prompt: 'Complete: "I ____ a student."', options: ['am', 'is', 'are', 'be'], answer: 0, points: 1, explanation: 'Use "am" with the first-person singular pronoun "I".' },
        { id: 'g2', level: 'A0', topic: 'articles', type: 'mc', prompt: 'Choose the correct article: "This is ____ apple."', options: ['a', 'an', 'the', '–'], answer: 1, points: 1, explanation: 'Use "an" before words starting with a vowel sound.' },
        { id: 'g3', level: 'A0', topic: 'plural', type: 'mc', prompt: 'What is the plural of "Child"?', options: ['Childs', 'Children', 'Childrens', 'Childes'], answer: 1, points: 1, explanation: '"Children" is an irregular plural.' },
        { id: 'g4', level: 'A0', topic: 'pronouns', type: 'mc', prompt: 'Complete: "____ is my best friend, Sarah."', options: ['He', 'She', 'They', 'It'], answer: 1, points: 1, explanation: 'Sarah is female, requiring the pronoun "She".' },
        { id: 'g5', level: 'A0', topic: 'possessive adjectives', type: 'mc', prompt: 'Complete: "John forgot ____ keys."', options: ['her', 'his', 'its', 'their'], answer: 1, points: 1, explanation: 'Use "his" for singular masculine possession.' },
        { id: 'g6', level: 'A0', topic: 'to be', type: 'mc', prompt: 'Complete: "They ____ at home today."', options: ['is', 'are', 'am', 'was'], answer: 1, points: 1, explanation: 'Plural subject "They" takes "are" in the present tense.' },
        { id: 'g7', level: 'A0', topic: 'articles', type: 'mc', prompt: 'Complete: "Look at ____ moon tonight!"', options: ['a', 'an', 'the', '–'], answer: 2, points: 1, explanation: 'Use "the" for unique celestial bodies.' },
        { id: 'g8', level: 'A0', topic: 'pronouns', type: 'mc', prompt: 'Complete: "Can you help ____ with this box?"', options: ['I', 'me', 'my', 'mine'], answer: 1, points: 1, explanation: 'The object pronoun required after a verb/preposition is "me".' },

        // A1 Level
        { id: 'g9', level: 'A1', topic: 'present simple', type: 'mc', prompt: 'Complete: "He ____ to work by train every day."', options: ['go', 'goes', 'going', 'went'], answer: 1, points: 2, explanation: 'Third-person singular present simple takes "-es" (goes).' },
        { id: 'g10', level: 'A1', topic: 'there is / are', type: 'mc', prompt: 'Complete: "____ three books on the table."', options: ['There is', 'There are', 'It is', 'They are'], answer: 1, points: 2, explanation: 'Use "There are" for plural countable nouns.' },
        { id: 'g11', level: 'A1', topic: 'can', type: 'mc', prompt: 'Select the correct sentence:', options: ['She cans swim.', 'She can swims.', 'She can swim.', 'She can to swim.'], answer: 2, points: 2, explanation: 'Modal "can" is followed by the bare infinitive.' },
        { id: 'g12', level: 'A1', topic: 'prepositions', type: 'mc', prompt: 'Complete: "The class starts ____ 9:00 AM."', options: ['in', 'on', 'at', 'by'], answer: 2, points: 2, explanation: 'Use "at" for specific clock times.' },
        { id: 'g13', level: 'A1', topic: 'frequency adverbs', type: 'mc', prompt: 'Select the correct word order:', options: ['Always I eat breakfast.', 'I eat always breakfast.', 'I always eat breakfast.', 'I eat breakfast always.'], answer: 2, points: 2, explanation: 'Adverbs of frequency go before main verbs.' },
        { id: 'g14', level: 'A1', topic: 'present simple negative', type: 'mc', prompt: 'Complete: "We ____ like coffee."', options: ['doesn\'t', 'don\'t', 'not', 'aren\'t'], answer: 1, points: 2, explanation: 'Present simple negative for "We" uses "don\'t".' },
        { id: 'g15', level: 'A1', topic: 'prepositions of place', type: 'mc', prompt: 'Complete: "The picture is ____ the wall."', options: ['in', 'on', 'at', 'under'], answer: 1, points: 2, explanation: 'Use "on" for surfaces.' },
        { id: 'g16', level: 'A1', topic: 'question words', type: 'mc', prompt: 'Complete: "____ is your birthday?"', options: ['Where', 'When', 'Who', 'Why'], answer: 1, points: 2, explanation: '"When" asks about time or dates.' },

        // A2 Level
        { id: 'g17', level: 'A2', topic: 'present continuous', type: 'mc', prompt: 'Complete: "Listen! Someone ____ at the door."', options: ['knocks', 'is knocking', 'knocked', 'has knocked'], answer: 1, points: 3, explanation: 'Actions happening right now use Present Continuous.' },
        { id: 'g18', level: 'A2', topic: 'past simple', type: 'mc', prompt: 'Complete: "Yesterday, I ____ a new laptop."', options: ['buy', 'bought', 'have bought', 'buying'], answer: 1, points: 3, explanation: 'Completed past actions with time markers (Yesterday) take Past Simple.' },
        { id: 'g19', level: 'A2', topic: 'comparatives', type: 'mc', prompt: 'Complete: "Tokyo is ____ than Lisbon."', options: ['big', 'bigger', 'more big', 'biggest'], answer: 1, points: 3, explanation: 'One-syllable adjectives form comparatives with "-er".' },
        { id: 'g20', level: 'A2', topic: 'superlatives', type: 'mc', prompt: 'Complete: "This is ____ mountain in the world."', options: ['the highest', 'higher', 'most high', 'the higher'], answer: 0, points: 3, explanation: 'Superlatives take "the" + adjective + "-est".' },
        { id: 'g21', level: 'A2', topic: 'future going to', type: 'mc', prompt: 'Complete: "Look at those dark clouds! It ____ rain."', options: ['will', 'is going to', 'rains', 'shall'], answer: 1, points: 3, explanation: 'Use "be going to" for predictions based on present evidence.' },
        { id: 'g22', level: 'A2', topic: 'countable/uncountable', type: 'mc', prompt: 'Complete: "How ____ sugar do you need?"', options: ['many', 'much', 'few', 'number of'], answer: 1, points: 3, explanation: 'Uncountable nouns (sugar) take "much" in questions.' },
        { id: 'g23', level: 'A2', topic: 'past simple irregular', type: 'mc', prompt: 'Complete: "She ____ her wallet on the bus."', options: ['losted', 'lost', 'loose', 'has losted'], answer: 1, points: 3, explanation: 'Past simple of "lose" is "lost".' },
        { id: 'g24', level: 'A2', topic: 'modals of obligation', type: 'mc', prompt: 'Complete: "You ____ stop at a red light."', options: ['must', 'might', 'should', 'could'], answer: 0, points: 3, explanation: '"Must" expresses strict rule or obligation.' },

        // B1 Level
        { id: 'g25', level: 'B1', topic: 'present perfect', type: 'mc', prompt: 'Complete: "I ____ to Rome twice in my life."', options: ['went', 'have been', 'was going', 'had been'], answer: 1, points: 4, explanation: 'Life experiences without specific time markers take Present Perfect.' },
        { id: 'g26', level: 'B1', topic: 'first conditional', type: 'mc', prompt: 'Complete: "If it rains tomorrow, we ____ the match."', options: ['cancel', 'will cancel', 'would cancel', 'canceled'], answer: 1, points: 4, explanation: 'First conditional: If + present simple, will + verb.' },
        { id: 'g27', level: 'B1', topic: 'relative clauses', type: 'mc', prompt: 'Complete: "The artist ____ painted this mural won an award."', options: ['which', 'who', 'whose', 'where'], answer: 1, points: 4, explanation: 'Use relative pronoun "who" for people.' },
        { id: 'g28', level: 'B1', topic: 'passive voice', type: 'mc', prompt: 'Complete: "The new bridge ____ built next year."', options: ['will be', 'is being', 'was', 'has been'], answer: 0, points: 4, explanation: 'Future simple passive: will + be + past participle.' },
        { id: 'g29', level: 'B1', topic: 'gerunds vs infinitives', type: 'mc', prompt: 'Complete: "She enjoys ____ in her free time."', options: ['to paint', 'painting', 'paint', 'painted'], answer: 1, points: 4, explanation: 'Verb "enjoy" is followed by a gerund (-ing).' },
        { id: 'g30', level: 'B1', topic: 'modals of deduction', type: 'mc', prompt: 'Complete: "He has been working all day. He ____ be exhausted."', options: ['can', 'must', 'should', 'would'], answer: 1, points: 4, explanation: '"Must" expresses high logical certainty.' },
        { id: 'g31', level: 'B1', topic: 'present perfect continuous', type: 'mc', prompt: 'Complete: "They ____ for two hours."', options: ['are waiting', 'have been waiting', 'waited', 'were waiting'], answer: 1, points: 4, explanation: 'Action starting in past continuing to present with duration uses Present Perfect Continuous.' },
        { id: 'g32', level: 'B1', topic: 'used to', type: 'mc', prompt: 'Complete: "When I was young, I ____ live in a small village."', options: ['used to', 'would to', 'am used to', 'was used to'], answer: 0, points: 4, explanation: '"Used to" expresses past states or habits.' },

        // B2 Level
        { id: 'g33', level: 'B2', topic: 'reported speech', type: 'mc', prompt: 'Direct speech: "I am leaving." -> Reported speech: "She said that she ____."', options: ['is leaving', 'was leaving', 'has been leaving', 'had left'], answer: 1, points: 5, explanation: 'Present continuous shifts back to Past continuous in reported speech.' },
        { id: 'g34', level: 'B2', topic: 'second conditional', type: 'mc', prompt: 'Complete: "If I won the lottery, I ____ a house in Spain."', options: ['will buy', 'would buy', 'bought', 'had bought'], answer: 1, points: 5, explanation: 'Second conditional: If + past simple, would + bare infinitive.' },
        { id: 'g35', level: 'B2', topic: 'third conditional', type: 'mc', prompt: 'Complete: "If you had studied harder, you ____ the exam."', options: ['would pass', 'would have passed', 'passed', 'had passed'], answer: 1, points: 5, explanation: 'Third conditional: If + past perfect, would have + past participle.' },
        { id: 'g36', level: 'B2', topic: 'wish', type: 'mc', prompt: 'Complete: "I wish I ____ more time to travel."', options: ['have', 'had', 'would have', 'have had'], answer: 1, points: 5, explanation: 'Wish regarding present desires takes Past Simple.' },
        { id: 'g37', level: 'B2', topic: 'phrasal verbs', type: 'mc', prompt: 'Complete: "The meeting was ____ due to unforeseen circumstances."', options: ['called off', 'put down', 'taken over', 'brought up'], answer: 0, points: 5, explanation: '"Called off" means cancelled.' },
        { id: 'g38', level: 'B2', topic: 'advanced connectors', type: 'mc', prompt: 'Complete: "____ the heavy rain, the event proceeded as scheduled."', options: ['Despite', 'Although', 'Even though', 'In spite'], answer: 0, points: 5, explanation: '"Despite" is followed by a noun phrase.' },
        { id: 'g39', level: 'B2', topic: 'inversion', type: 'mc', prompt: 'Complete: "Hardly ____ home when the phone rang."', options: ['I had arrived', 'had I arrived', 'did I arrive', 'I arrived'], answer: 1, points: 5, explanation: 'Negative adverbials like "Hardly" at sentence start require auxiliary inversion.' },
        { id: 'g40', level: 'B2', topic: 'mixed conditionals', type: 'mc', prompt: 'Complete: "If I had taken that job last year, I ____ living in London now."', options: ['would be', 'will be', 'had been', 'am'], answer: 0, points: 5, explanation: 'Mixed conditional (Past action -> Present result): If + past perfect, would + infinitive.' }
    ],

    // =========================================================================
    // WRITING PROMPTS (5 Progressive Prompts)
    // =========================================================================
    writing: [
        { id: 'w1', level: 'A0', minWords: 15, title: 'Task 1: Personal Introduction', text: 'Introduce yourself. Write 2-3 short sentences stating your name, country of origin, and job or hobby.' },
        { id: 'w2', level: 'A1', minWords: 30, title: 'Task 2: Daily Routine', text: 'Describe your typical daily routine. Mention what time you wake up, what you eat, and what you do in the evening.' },
        { id: 'w3', level: 'A2', minWords: 50, title: 'Task 3: Memorable Holiday', text: 'Describe your last vacation or a memorable trip. Where did you go, who were you with, and what did you enjoy most?' },
        { id: 'w4', level: 'B1', minWords: 80, title: 'Task 4: Opinion Paragraph', text: 'Some people prefer working from home, while others prefer working in an office. Give your opinion with specific reasons.' },
        { id: 'w5', level: 'B2', minWords: 120, title: 'Task 5: Formal Problem-Solving Email', text: 'Write a formal email to a hotel manager complaining about a disrupted stay and proposing a fair resolution (e.g., refund or voucher).' }
    ],

    // =========================================================================
    // SPEAKING PROMPTS (10 Tasks)
    // =========================================================================
    speaking: [
        { id: 's1', level: 'A0', prepSec: 10, title: 'Task 1: Self Introduction', text: 'Please state your name, where you live, and your favorite color.' },
        { id: 's2', level: 'A1', prepSec: 10, title: 'Task 2: Family Description', text: 'Describe your family members briefly. Mention their names and what they do.' },
        { id: 's3', level: 'A1', prepSec: 15, title: 'Task 3: Your Hometown', text: 'Talk about your city or town. What is special about it?' },
        { id: 's4', level: 'A2', prepSec: 15, title: 'Task 4: A Past Event', text: 'Describe a memorable celebration or party you attended in the past.' },
        { id: 's5', level: 'A2', prepSec: 15, title: 'Task 5: Technology', text: 'Talk about a gadget or device you use every day and why you like it.' },
        { id: 's6', level: 'B1', prepSec: 20, title: 'Task 6: Social Media Opinion', text: 'Do you think social media brings people closer or pushes them apart? Give reasons.' },
        { id: 's7', level: 'B1', prepSec: 20, title: 'Task 7: Solving a Problem', text: 'Explain a problem you faced recently at work or study and how you solved it.' },
        { id: 's8', level: 'B2', prepSec: 25, title: 'Task 8: Future Career Goal', text: 'Describe your professional goals for the next five years and how you plan to achieve them.' },
        { id: 's9', level: 'B2', prepSec: 25, title: 'Task 9: Event Narrative', text: 'Narrate a situation where something went wrong unexpectedly and how you reacted under pressure.' },
        { id: 's10', level: 'B2', prepSec: 30, title: 'Task 10: Pros & Cons', text: 'Discuss the advantages and disadvantages of artificial intelligence in modern education.' }
    ]
};