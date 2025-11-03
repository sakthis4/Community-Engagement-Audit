import { AuditData, Recommendation, QuestionType, ReportData } from './types';

const freqOptions = [
  { label: 'Frequently', value: 5 },
  { label: 'Often', value: 4 },
  { label: 'Sometimes', value: 3 },
  { label: 'Rarely', value: 2 },
  { label: 'Not at all', value: 1 },
];

const likert5Options = [
  { label: 'Fully describes', value: 5 },
  { label: 'Mostly describes', value: 4 },
  { label: 'Partially describes', value: 3 },
  { label: 'Rarely describes', value: 2 },
  { label: "We don't do this", value: 1 },
];

const true5Options = [
    { label: 'Always true', value: 5 },
    { label: 'Frequently true', value: 4 },
    { label: 'Sometimes true', value: 3 },
    { label: 'Rarely true', value: 2 },
    { label: 'Not true', value: 1 },
]

const perceptionSourceOptions = [
    { label: 'Recent surveys/feedback', value: 1 },
    { label: 'Community meetings', value: 2 },
    { label: 'Social media monitoring', value: 3 },
    { label: 'Direct conversations', value: 4 },
    { label: 'Board meeting public comments', value: 5 },
    { label: 'Staff reports', value: 6 },
    { label: 'Informal observations', value: 7 },
];

export const AUDIT_DATA: AuditData = {
  categories: [
    { id: 'cat1', title: 'Stakeholder Identification & Curation' },
    { id: 'cat2', title: 'Invitation & Positioning' },
    { id: 'cat3', title: 'Engagement Structure & Sustainability' },
    { id: 'cat4', title: 'Information Transparency' },
    { id: 'cat5', title: 'Dialogue Quality & Psychological Safety' },
    { id: 'cat6', title: 'Commitment & Follow-Through' },
    { id: 'cat7', title: 'Overall Communication Approach' },
  ],
  sections: [
    {
      id: 'districtInfo',
      title: 'District Information',
      questions: [
        { id: 'districtName', sectionId: 'districtInfo', type: QuestionType.Text, text: 'District Name', isScored: false, weight: 0, maxPoints: 0 },
        { id: 'intervieweeName', sectionId: 'districtInfo', type: QuestionType.Text, text: 'Interviewee Name', isScored: false, weight: 0, maxPoints: 0 },
        { id: 'titleRole', sectionId: 'districtInfo', type: QuestionType.Text, text: 'Title/Role', isScored: false, weight: 0, maxPoints: 0 },
        { id: 'date', sectionId: 'districtInfo', type: QuestionType.Date, text: 'Date', isScored: false, weight: 0, maxPoints: 0 },
      ],
    },
    {
      id: 'background',
      title: 'Background Information',
      description: 'In a typical school year, how often does your district use or conduct the community communications and engagement events below.',
      questions: [
        { id: 'bg_2', sectionId: 'background', type: QuestionType.Radio, text: '2. Town Hall Meetings', options: freqOptions, isScored: false, weight: 0, maxPoints: 0 },
        { id: 'bg_7', sectionId: 'background', type: QuestionType.Radio, text: '7. Online Surveys', options: freqOptions, isScored: false, weight: 0, maxPoints: 0 },
        {
          id: 'bg_15',
          sectionId: 'background',
          type: QuestionType.RadioGrid,
          text: '15. How often do you use the following social media platforms do you regularly use to communicate or engage with stakeholders.',
          subQuestions: [
            { id: 'facebook', label: 'Facebook' },
            { id: 'youtube', label: 'YouTube' },
            { id: 'instagram', label: 'Instagram' },
          ],
          options: [
            { label: 'Frequently', value: 5 },
            { label: 'Often', value: 4 },
            { label: 'Once in a while', value: 3 },
            { label: 'Seldom', value: 2 },
            { label: 'Not at all', value: 1 },
          ],
          isScored: false,
          weight: 0,
          maxPoints: 0
        },
        {
          id: 'bg_17',
          sectionId: 'background',
          type: QuestionType.RadioGrid,
          text: '17. How actively involved are the people holding the positions listed below in your current community engagement efforts?',
          subQuestions: [
            { id: 'superintendent', label: 'Superintendent' },
            { id: 'comm_director', label: 'Communications Director' },
            { id: 'board', label: 'Board of Education' },
          ],
          options: [
            { label: 'Extremely active', value: 5 },
            { label: 'Very active', value: 4 },
            { label: 'Often active', value: 3 },
            { label: 'Sometimes active', value: 2 },
            { label: 'Not often active', value: 1 },
          ],
          isScored: false,
          weight: 0,
          maxPoints: 0
        },
      ],
    },
    {
      id: 'website',
      title: 'School District Website(s)',
      questions: [
        { id: 'web_18', sectionId: 'website', type: QuestionType.Radio, text: '18. How often do you update or add content to your website?', options: freqOptions, isScored: false, weight: 0, maxPoints: 0 },
        { id: 'web_19', sectionId: 'website', type: QuestionType.Radio, text: '19. Do you have student / parent / staff portals that require a special login?', options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }], isScored: false, weight: 0, maxPoints: 0 },
        { 
            id: 'web_20', sectionId: 'website', type: QuestionType.Checkbox, text: '20. Which of the following have you found most effective on your website:', 
            options: [
                { label: 'Videos', value: 1 },
                { label: 'District or School News', value: 3 },
                { label: 'Information on District Issues (e.g. Bond, Levy, Facilities, new curriculum, technology)', value: 4 },
            ],
            isScored: false, weight: 0, maxPoints: 0 
        },
         { id: 'web_20_other', sectionId: 'website', type: QuestionType.Text, text: 'Other (please explain)', isScored: false, weight: 0, maxPoints: 0, noteLabel: "Effectiveness explanation" },
      ]
    },
    {
        id: 'cat1',
        title: 'Stakeholder Identification & Curation',
        description: 'How systematically do you identify and recruit stakeholders for engagement?',
        questions: [
            { id: '1.1', sectionId: 'cat1', type: QuestionType.Radio, text: '21. Our district uses a deliberate, strategic process to identify stakeholders for engagement activities.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '1.2', sectionId: 'cat1', type: QuestionType.Radio, text: '22. We actively work to ensure our stakeholder groups reflect the demographic diversity of our community.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '1.4', sectionId: 'cat1', type: QuestionType.Radio, text: '24. We intentionally include voices that are typically underrepresented or marginalized in district decision-making.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '1.5', sectionId: 'cat1', type: QuestionType.Radio, text: '25. Students are included as valued stakeholders in our engagement processes.', options: likert5Options, isScored: true, weight: 2, maxPoints: 8 },
        ]
    },
    {
        id: 'cat2',
        title: 'Invitation & Positioning',
        description: 'How do you frame and extend invitations to stakeholders?',
        questions: [
            { id: '2.1', sectionId: 'cat2', type: QuestionType.Radio, text: '27. Invitations to participate come from respected leaders rather than generic district communications.', options: likert5Options, isScored: true, weight: 2, maxPoints: 8 },
            { id: '2.2', sectionId: 'cat2', type: QuestionType.Radio, text: '28. Participation in stakeholder engagement activities is positioned as a distinct honor and responsibility.', options: likert5Options, isScored: true, weight: 2, maxPoints: 8 },
            { id: '2.4', sectionId: 'cat2', type: QuestionType.Radio, text: '30. Our invitations clearly communicate the purpose, time commitment, and expected outcomes.', options: likert5Options, isScored: true, weight: 2, maxPoints: 8 },
            { id: '2.5', sectionId: 'cat2', type: QuestionType.Radio, text: '31. We provide support (childcare, translation, meals, transportation, stipends) to remove barriers to participation.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
        ]
    },
    {
        id: 'cat3',
        title: 'Engagement Structure & Sustainability',
        description: 'How are your engagement activities designed and sustained over time?',
        questions: [
            { id: '3.1', sectionId: 'cat3', type: QuestionType.Radio, text: '32. We engage stakeholders in multiple, connected activities over time.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '3.2', sectionId: 'cat3', type: QuestionType.Radio, text: '33. Our engagement processes include collaborative work sessions where stakeholders actively problem-solve together.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '3.4', sectionId: 'cat3', type: QuestionType.Radio, text: '35. Stakeholder engagement is embedded in our district culture and calendar.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '3.7', sectionId: 'cat3', type: QuestionType.Radio, text: '38. We collect feedback from participants about the quality and effectiveness of our engagement processes.', options: likert5Options, isScored: true, weight: 2, maxPoints: 8 },
        ]
    },
    {
        id: 'cat4',
        title: 'Information Transparency',
        description: 'How openly do you share information with stakeholders and the broader community?',
        questions: [
            { id: '4.1', sectionId: 'cat4', type: QuestionType.Radio, text: '39. We share the same data, challenges, and current realities with stakeholder groups that district leadership discusses internally.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '4.2', sectionId: 'cat4', type: QuestionType.Radio, text: '40. We proactively share difficult information about challenges, gaps, and areas where we need improvement.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '4.5', sectionId: 'cat4', type: QuestionType.Radio, text: '43. Results and recommendations from stakeholder engagement are presented to the school board and shared publicly.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '4.6', sectionId: 'cat4', type: QuestionType.Radio, text: '44. When we cannot implement stakeholder recommendations, we explain why and the factors that influenced the final decision.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
        ]
    },
    {
        id: 'cat5',
        title: 'Dialogue Quality & Psychological Safety',
        description: 'How safe and productive is the dialogue in your engagement processes?',
        questions: [
            { id: '5.1', sectionId: 'cat5', type: QuestionType.Radio, text: '45. Stakeholders feel comfortable sharing perspectives that differ from district leadership or majority opinion.', options: true5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '5.3', sectionId: 'cat5', type: QuestionType.Radio, text: '47. Stakeholders are willing to change their position based on data and discussion.', options: true5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '5.4', sectionId: 'cat5', type: QuestionType.Radio, text: '48. District staff participate as learners and collaborators in engagement sessions.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '5.6', sectionId: 'cat5', type: QuestionType.Radio, text: '50. All voices are heard and valued in our engagement processes, regardless of the participant\'s background or role.', options: true5Options, isScored: true, weight: 3, maxPoints: 12 },
        ]
    },
    {
        id: 'cat6',
        title: 'Commitment & Follow-Through',
        description: 'How do you act on stakeholder input and maintain accountability?',
        questions: [
            { id: '6.1', sectionId: 'cat6', type: QuestionType.Radio, text: '52. Stakeholder input directly influences district decisions and priorities.', options: true5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '6.2', sectionId: 'cat6', type: QuestionType.Radio, text: '53. We have clear processes for how stakeholder recommendations move from conversation to action.', options: likert5Options, isScored: true, weight: 3, maxPoints: 12 },
            { id: '6.4', sectionId: 'cat6', type: QuestionType.Radio, text: '55. Stakeholders understand that not all recommendations can be implemented, but they see their input valued in the final decisions.', options: true5Options, isScored: true, weight: 2, maxPoints: 8 },
            { id: '6.7', sectionId: 'cat6', type: QuestionType.Radio, text: '58. Our follow-through builds trust and increases willingness of stakeholders to participate in future engagement.', options: true5Options, isScored: true, weight: 2, maxPoints: 8 },
        ]
    },
    {
        id: 'cat7',
        title: 'Overall Communication Approach',
        description: 'Diagnostic questions to assess your current engagement maturity',
        questions: [
            { id: '7.1', sectionId: 'cat7', type: QuestionType.Radio, text: '59. When facing a significant district challenge or decision, which best describes your typical approach?', 
                options: [
                    { label: 'We announce the decision through newsletters, website, and social media', value: 0 },
                    { label: 'We hold information sessions where we present the issue and answer questions', value: 1 },
                    { label: 'We conduct surveys or town halls to gather broad input before deciding', value: 2 },
                    { label: 'We convene a diverse stakeholder group to collaboratively analyze data and develop solutions', value: 3 },
                ],
                isScored: true, weight: 3, maxPoints: 9
            },
            { id: '7.2', sectionId: 'cat7', type: QuestionType.Radio, text: '60. How frequently does your district engage in authentic, collaborative community engagement?', 
                options: [
                    { label: 'Rarely or never - we primarily use one-way communication', value: 0 },
                    { label: 'Occasionally, when required or during a crisis', value: 1 },
                    { label: 'Regularly, for major decisions (2-4 times per year)', value: 2 },
                    { label: 'Continuously - it is embedded in our culture and practice', value: 3 },
                ],
                isScored: true, weight: 3, maxPoints: 9
            },
            { id: '7.4', sectionId: 'cat7', type: QuestionType.Radio, text: '62. Who typically participates in your district\'s community engagement activities?', 
                options: [
                    { label: 'Primarily the same vocal community members or advocates who always show up', value: 0 },
                    { label: 'Anyone who responds to open invitations or attends public meetings', value: 1 },
                    { label: 'A mix of self-selected participants and some targeted recruitment', value: 2 },
                    { label: 'Carefully selected, diverse stakeholders recruited to represent the community', value: 3 },
                ],
                isScored: true, weight: 2, maxPoints: 6
            },
            { id: '7.6', sectionId: 'cat7', type: QuestionType.Radio, text: '64. What is the primary purpose of your district\'s community engagement efforts?', 
                options: [
                    { label: 'To inform the community about district decisions and activities', value: 0 },
                    { label: 'To build support for initiatives leadership has already developed', value: 1 },
                    { label: 'To gather feedback that may influence decisions leadership will make', value: 2 },
                    { label: 'To share power and build collective ownership of challenges and solutions', value: 3 },
                ],
                isScored: true, weight: 3, maxPoints: 9
            },
        ]
    },
    {
        id: 'perceptions',
        title: 'Community Perceptions',
        description: 'For each stakeholder group, estimate what percentage would fall into each category based on your observations, feedback, and interactions. All three percentages must total 100% for each group.',
        questions: [
            { 
                id: 'perc_65', 
                sectionId: 'perceptions',
                type: QuestionType.PercentageGroup, 
                text: '65. GROUP 1: PARENTS', 
                subQuestions: [
                    {id: 'promoters', label: 'Promoters (9-10): Would enthusiastically recommend our district'},
                    {id: 'passives', label: 'Passives (7-8): Satisfied but not vocal advocates'},
                    {id: 'detractors', label: 'Detractors (0-6): Have concerns or unlikely to recommend'},
                ],
                isScored: false, weight: 0, maxPoints: 0 
            },
            { 
                id: 'perc_68', 
                sectionId: 'perceptions',
                type: QuestionType.PercentageGroup, 
                text: '68. GROUP 2: FACULTY & STAFF', 
                subQuestions: [
                    {id: 'promoters', label: 'Promoters (9-10): Would enthusiastically recommend our district'},
                    {id: 'passives', label: 'Passives (7-8): Satisfied but not vocal advocates'},
                    {id: 'detractors', label: 'Detractors (0-6): Have concerns or unlikely to recommend'},
                ],
                isScored: false, weight: 0, maxPoints: 0 
            },
             { 
                id: 'perc_71', 
                sectionId: 'perceptions',
                type: QuestionType.PercentageGroup, 
                text: '71. GROUP 3: STUDENTS', 
                subQuestions: [
                    {id: 'promoters', label: 'Promoters (9-10): Would enthusiastically recommend our district'},
                    {id: 'passives', label: 'Passives (7-8): Satisfied but not vocal advocates'},
                    {id: 'detractors', label: 'Detractors (0-6): Have concerns or unlikely to recommend'},
                ],
                isScored: false, weight: 0, maxPoints: 0 
            },
             { 
                id: 'perc_74', 
                sectionId: 'perceptions',
                type: QuestionType.PercentageGroup, 
                text: '74. GROUP 4: AFFILIATED COMMUNITY MEMBERS (businesses, organizations)', 
                subQuestions: [
                    {id: 'promoters', label: 'Promoters (9-10): Would enthusiastically recommend our district'},
                    {id: 'passives', label: 'Passives (7-8): Satisfied but not vocal advocates'},
                    {id: 'detractors', label: 'Detractors (0-6): Have concerns or unlikely to recommend'},
                ],
                isScored: false, weight: 0, maxPoints: 0 
            },
            { 
                id: 'perc_77', 
                sectionId: 'perceptions',
                type: QuestionType.PercentageGroup, 
                text: '77. GROUP 5: UNAFFILIATED COMMUNITY MEMBERS (residents without children in schools)', 
                subQuestions: [
                    {id: 'promoters', label: 'Promoters (9-10): Would enthusiastically recommend our district'},
                    {id: 'passives', label: 'Passives (7-8): Satisfied but not vocal advocates'},
                    {id: 'detractors', label: 'Detractors (0-6): Have concerns or unlikely to recommend'},
                ],
                isScored: false, weight: 0, maxPoints: 0 
            },
        ]
    }
  ],
};

export const RECOMMENDATIONS: Recommendation[] = [
    {
        priority: 'CRITICAL',
        category: 'cat6',
        title: 'Close the Feedback Loop',
        description: "Always report back on what happened with stakeholder input. Create a clear process for how recommendations move from conversation to action. Show how input influenced decisions. Track commitments and report on progress. When stakeholders see their wisdom valued—even if not every recommendation is implemented—they become advocates in the broader community. This follow-through is essential for building trust and sustained engagement.",
    },
    {
        priority: 'HIGH',
        category: 'cat1',
        title: 'Develop a Stakeholder Curation Process',
        description: "Create criteria for selecting stakeholders similar to recruiting athletes for a team. Consider: Who has credibility in different communities? Who brings diverse perspectives? Who represents underserved populations? Who has relevant expertise? Document your recruiting framework and use it consistently to ensure representative participation.",
    },
    {
        priority: 'HIGH',
        category: 'cat2',
        title: 'Elevate the Invitation Process',
        description: "Have invitations come from respected leaders (superintendent, board members, principals) rather than generic communications. Position participation as a distinct honor and responsibility. Publicize the selection of stakeholders. Remove barriers by providing childcare, translation, meals, transportation, or stipends. Make it clear this is not just another meeting—it matters.",
    },
    {
        priority: 'HIGH',
        category: 'cat3',
        title: 'Design Sustained, Multi-Touch Engagement',
        description: "Move beyond one-off meetings to a series of connected activities over time. Use structured formats like focus groups, design thinking sessions, or citizen advisory teams that meet regularly (e.g., monthly for 6 months). This builds relationships, shared understanding, and collective ownership of solutions. Budget for this work and assign staff to coordinate it.",
    },
    {
        priority: 'HIGH',
        category: 'cat4',
        title: 'Build Trust Through Radical Transparency',
        description: "Share the same data, constraints, and challenges with stakeholders that leadership discusses internally. Include difficult realities, not just positive news. Communicate budget limitations, policy constraints, and workforce challenges. When you can't implement stakeholder recommendations, explain exactly why and what factors influenced the decision. This honesty builds credibility and shared understanding of complex trade-offs.",
    },
    {
        priority: 'HIGH',
        category: 'cat5',
        title: 'Create Psychological Safety for Authentic Dialogue',
        description: "Establish ground rules that promote respectful disagreement and open-mindedness. Consider having participants sign a code of conduct. Use skilled facilitators (internal or external) who can ensure all voices are heard. Model openness to changing your position based on new information. Address conflicts constructively rather than avoiding them. Make it safe to challenge the status quo.",
    },
    {
        priority: 'HIGH',
        category: 'cat7',
        title: 'Shift Your Default Communication Paradigm',
        description: "The diagnostic questions reveal how deeply embedded your current approach is. If primarily one-way or reactive, commit to a fundamental shift: before announcing major decisions, engage stakeholders in understanding the challenge and co-creating solutions. Make engagement the default, not the exception. This requires a culture shift at the leadership level.",
    },
];

// Mock data for dashboard
export const MOCK_REPORTS: ReportData[] = [
    {
        districtInfo: { districtName: 'Northwood School District', intervieweeName: 'Jane Doe', titleRole: 'Superintendent', date: '2023-10-26' },
        overallScore: 88,
        maturityLevel: 'Exemplary',
        maturityCharacteristics: ['Sophisticated, embedded engagement practices', 'Fully aligned with "Six I\'s" framework', 'Engagement authentically influences decisions'],
        categoryScores: [
            { id: 'cat1', title: 'Stakeholder Identification & Curation', score: 48, maxScore: 52, percentage: 92 },
            { id: 'cat2', title: 'Invitation & Positioning', score: 38, maxScore: 44, percentage: 86 },
            { id: 'cat3', title: 'Engagement Structure & Sustainability', score: 40, maxScore: 44, percentage: 91 },
            { id: 'cat4', title: 'Information Transparency', score: 50, maxScore: 56, percentage: 89 },
            { id: 'cat5', title: 'Dialogue Quality & Psychological Safety', score: 52, maxScore: 60, percentage: 87 },
            { id: 'cat6', title: 'Commitment & Follow-Through', score: 45, maxScore: 60, percentage: 75 },
            { id: 'cat7', title: 'Overall Communication Approach', score: 35, maxScore: 42, percentage: 83 },
        ],
        recommendations: [{ priority: 'MEDIUM', title: 'Deepen and Sustain Engagement Practices', description: 'Focus on making engagement even more embedded in culture and strengthening feedback loops.', category: 'Overall' }],
        answers: {},
        notes: {},
    },
    {
        districtInfo: { districtName: 'Maple Creek Unified', intervieweeName: 'John Smith', titleRole: 'Communications Director', date: '2023-11-05' },
        overallScore: 62,
        maturityLevel: 'Developing',
        maturityCharacteristics: ['Moving beyond one-way communication', 'Interactive sessions but limited collaboration', 'Feedback loops often incomplete'],
        categoryScores: [
            { id: 'cat1', title: 'Stakeholder Identification & Curation', score: 25, maxScore: 52, percentage: 48 },
            { id: 'cat2', title: 'Invitation & Positioning', score: 30, maxScore: 44, percentage: 68 },
            { id: 'cat3', title: 'Engagement Structure & Sustainability', score: 28, maxScore: 44, percentage: 64 },
            { id: 'cat4', title: 'Information Transparency', score: 35, maxScore: 56, percentage: 63 },
            { id: 'cat5', title: 'Dialogue Quality & Psychological Safety', score: 40, maxScore: 60, percentage: 67 },
            { id: 'cat6', title: 'Commitment & Follow-Through', score: 30, maxScore: 60, percentage: 50 },
            { id: 'cat7', title: 'Overall Communication Approach', score: 25, maxScore: 42, percentage: 60 },
        ],
        recommendations: [
            { priority: 'HIGH', title: 'Move Beyond Input-Gathering to Co-Creation', description: 'Design processes where stakeholders collaborate with leadership to develop solutions, not just react to proposals.', category: 'Overall' },
            { priority: 'HIGH', category: 'cat1', title: 'Develop a Stakeholder Curation Process', description: "Create criteria for selecting stakeholders similar to recruiting athletes for a team." }
        ],
        answers: {},
        notes: {},
    },
    {
        districtInfo: { districtName: 'River Valley Public Schools', intervieweeName: 'Emily White', titleRole: 'Principal', date: '2023-11-12' },
        overallScore: 35,
        maturityLevel: 'Emerging',
        maturityCharacteristics: ['Primarily one-way communication', 'Reactive rather than proactive engagement', 'Stakeholder input rarely influences decisions'],
        categoryScores: [
            { id: 'cat1', title: 'Stakeholder Identification & Curation', score: 15, maxScore: 52, percentage: 29 },
            { id: 'cat2', title: 'Invitation & Positioning', score: 18, maxScore: 44, percentage: 41 },
            { id: 'cat3', title: 'Engagement Structure & Sustainability', score: 12, maxScore: 44, percentage: 27 },
            { id: 'cat4', title: 'Information Transparency', score: 20, maxScore: 56, percentage: 36 },
            { id: 'cat5', title: 'Dialogue Quality & Psychological Safety', score: 25, maxScore: 60, percentage: 42 },
            { id: 'cat6', title: 'Commitment & Follow-Through', score: 22, maxScore: 60, percentage: 37 },
            { id: 'cat7', 'title': 'Overall Communication Approach', score: 15, maxScore: 42, percentage: 36 },
        ],
        recommendations: [
            { priority: 'CRITICAL', title: 'Shift from One-Way Communication to Dialogue', description: 'Begin by creating opportunities for stakeholders to respond, ask questions, and share perspectives.', category: 'Overall' },
            { priority: 'CRITICAL', title: 'Start Small with Strategic Stakeholder Selection', description: 'Identify 10-15 stakeholders who represent your community\'s demographics and personally invite them to participate.', category: 'Overall' },
            { priority: 'CRITICAL', category: 'cat6', title: 'Close the Feedback Loop', description: 'Always report back on what happened with stakeholder input.' },
        ],
        answers: {},
        notes: {},
    },
];