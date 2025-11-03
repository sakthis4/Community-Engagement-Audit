
import { AUDIT_DATA, RECOMMENDATIONS } from '../constants';
import { Answers, Question, ReportData, CategoryScore, Recommendation, DistrictInfo, Notes } from '../types';

const allQuestions = AUDIT_DATA.sections.flatMap(s => s.questions);

const calculateRawScore = (question: Question, answer: any): number => {
    if (!question.isScored || answer === undefined || answer === null || answer === '') {
        return 0;
    }
    const value = Number(answer);
    if (isNaN(value)) {
        return 0;
    }

    if (question.id.startsWith('7.')) { // Diagnostic questions
        return value * question.weight;
    } else { // Likert scale questions
        return (value - 1) * question.weight;
    }
};

const getMaturityLevel = (score: number): { level: string; characteristics: string[] } => {
    if (score >= 86) {
        return {
            level: 'Exemplary',
            characteristics: [
                'Sophisticated, embedded engagement practices',
                'Fully aligned with "Six I\'s" framework',
                'Engagement authentically influences decisions',
                'Stakeholders are co-creators, not just consulted',
                'Strong culture of transparency and follow-through',
            ]
        };
    }
    if (score >= 66) {
        return {
            level: 'Proficient',
            characteristics: [
                'Strong engagement practices in place',
                'Stakeholders meaningfully involved',
                'Most elements of authentic engagement present',
                'Opportunities to deepen specific areas',
                'Generally good transparency and accountability',
            ]
        };
    }
    if (score >= 41) {
        return {
            level: 'Developing',
            characteristics: [
                'Moving beyond one-way communication',
                'Interactive sessions but limited collaboration',
                'Engagement exists but may be inconsistent',
                'Stakeholder selection not strategic',
                'Feedback loops often incomplete',
            ]
        };
    }
    return {
        level: 'Emerging',
        characteristics: [
            'Primarily one-way communication',
            'Limited authentic dialogue',
            'Reactive rather than proactive engagement',
            'Stakeholder input rarely influences decisions',
            'Significant opportunity for transformation',
        ]
    };
};

const generateRecommendations = (categoryScores: CategoryScore[], overallScore: number): Recommendation[] => {
    const recommendations: Recommendation[] = [];

    // Overall score-based recommendations
    if (overallScore <= 40) {
        recommendations.push({
            priority: 'CRITICAL',
            title: 'Shift from One-Way Communication to Dialogue',
            description: "The district is primarily using one-way communication. Begin by creating opportunities for stakeholders to respond, ask questions, and share perspectives—not just receive information. Start with one significant issue and design a process where stakeholders genuinely collaborate in developing solutions.",
            category: 'Overall'
        });
        recommendations.push({
            priority: 'CRITICAL',
            title: 'Start Small with Strategic Stakeholder Selection',
            description: "Rather than open forums that attract the same vocal participants, identify 10-15 stakeholders who represent your community's demographics, perspectives, and sectors. Personally invite them to participate in a focused, meaningful engagement process on one specific issue. This \"proof of concept\" can demonstrate the value of authentic engagement.",
            category: 'Overall'
        });
    } else if (overallScore <= 65) {
        recommendations.push({
            priority: 'HIGH',
            title: 'Move Beyond Input-Gathering to Co-Creation',
            description: "The district is gathering input, but stakeholders may not see how their voices shape decisions. Design processes where stakeholders collaborate with leadership to develop solutions, not just react to proposals. Use collaborative protocols, provide access to the same data leadership uses, and demonstrate that stakeholder wisdom directly influences outcomes.",
            category: 'Overall'
        });
    } else if (overallScore <= 85) {
         recommendations.push({
            priority: 'MEDIUM',
            title: 'Deepen and Sustain Engagement Practices',
            description: "The district has strong practices. Focus on making engagement even more embedded in culture, ensuring all voices are consistently heard, and strengthening feedback loops. Look for ways to expand successful practices to additional issues or communities within your district.",
            category: 'Overall'
        });
    }

    // Category-specific recommendations for scores < 50%
    const lowScoringCategories = categoryScores.filter(cs => cs.percentage < 50);

    for (const catScore of lowScoringCategories) {
        const rec = RECOMMENDATIONS.find(r => r.category === catScore.id);
        if (rec && !recommendations.some(r => r.title === rec.title)) {
            recommendations.push(rec);
        }
    }

    // Limit to 4-6 recommendations
    return recommendations.slice(0, 6);
};


export const calculateReport = (answers: Answers, notes: Notes, districtInfo: DistrictInfo): ReportData => {
    let totalRawScore = 0;
    let totalMaxScore = 0;

    const categoryScoresMap: Record<string, { rawScore: number, maxScore: number }> = {};

    AUDIT_DATA.categories.forEach(cat => {
        categoryScoresMap[cat.id] = { rawScore: 0, maxScore: 0 };
    });

    allQuestions.forEach(q => {
        if (q.isScored) {
            const rawScore = calculateRawScore(q, answers[q.id]);
            totalRawScore += rawScore;
            totalMaxScore += q.maxPoints;
            
            const categoryId = q.sectionId;
            if (categoryScoresMap[categoryId]) {
                categoryScoresMap[categoryId].rawScore += rawScore;
                categoryScoresMap[categoryId].maxScore += q.maxPoints;
            }
        }
    });

    const overallScore = totalMaxScore > 0 ? Math.round((totalRawScore / totalMaxScore) * 100) : 0;
    const { level: maturityLevel, characteristics: maturityCharacteristics } = getMaturityLevel(overallScore);

    const categoryScores: CategoryScore[] = AUDIT_DATA.categories.map(cat => {
        const scores = categoryScoresMap[cat.id];
        const percentage = scores.maxScore > 0 ? Math.round((scores.rawScore / scores.maxScore) * 100) : 0;
        return {
            id: cat.id,
            title: cat.title,
            score: scores.rawScore,
            maxScore: scores.maxScore,
            percentage: percentage
        };
    });

    const recommendations = generateRecommendations(categoryScores, overallScore);

    return {
        districtInfo,
        overallScore,
        maturityLevel,
        maturityCharacteristics,
        categoryScores,
        recommendations,
        answers,
        notes,
    };
};