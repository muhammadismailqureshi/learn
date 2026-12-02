// Course catalogue. Each chapter = one article from src/content/blog (by its file name, without .md)
// plus a short quiz. To add a course, add an object to `courses`. To change a quiz, edit its questions.

export interface Question {
	q: string;
	options: string[];
	answer: number; // index of the correct option (0 = first)
	explain: string;
}
export interface Chapter {
	lesson: string; // article id (file name without .md)
	title: string; // short chapter title
	quiz: Question[];
}
export interface Course {
	slug: string;
	code: string; // short code used in certificate IDs
	title: string;
	tagline: string;
	description: string;
	level: string;
	category: string; // Health, Medicine, Fitness, AI or Technology
	accent: 'navy' | 'orange' | 'green';
	outcomes: string[];
	chapters: Chapter[];
}

export const PASS_MARK = 70; // percent needed to pass a chapter quiz

const Q = (q: string, options: string[], answer: number, explain: string): Question => ({
	q,
	options,
	answer,
	explain,
});

export const courses: Course[] = [
	{
		slug: 'fitness-foundations',
		code: 'FIT',
		title: 'Fitness Foundations',
		tagline: 'Build strength, stamina and a routine you can keep.',
		description:
			'A beginner-friendly course covering strength training, cardio, mobility, nutrition for exercise, and how to build a sustainable routine with proper recovery.',
		level: 'Beginner',
		category: 'Fitness',
		accent: 'orange',
		outcomes: [
			'Follow a safe three-day strength programme',
			'Use the talk test and perceived effort to set cardio intensity',
			'Warm up properly and lower your injury risk',
			'Plan protein, carbohydrate and fluids around training',
			'Design a weekly plan and recognise signs of overtraining',
		],
		chapters: [
			{
				lesson: 'strength-training-beginners-guide',
				title: 'Strength training basics',
				quiz: [
					Q('The WHO recommends muscle-strengthening activities on at least how many days a week?', ['One day', 'Two or more days', 'Four days', 'Every day'], 1, 'WHO guidance for adults is muscle-strengthening at moderate or greater intensity on two or more days a week.'),
					Q('What does "progressive overload" mean?', ['Lifting the same weight forever', 'Gradually increasing the challenge over time', 'Lifting your maximum every session', 'Training only one muscle group'], 1, 'Muscles adapt to demands, so you gradually add weight, repetitions or sets to keep improving.'),
					Q('Which of the five basic movement patterns includes the push-up?', ['Hinge', 'Squat', 'Push', 'Pull'], 2, 'The push pattern covers push-ups, bench press and overhead press.'),
					Q('When do muscles actually become stronger?', ['During the workout only', 'During rest and recovery', 'Only while stretching', 'Only when they are sore'], 1, 'Training provides the stimulus, but adaptation happens during rest, sleep and good nutrition.'),
				],
			},
			{
				lesson: 'cardio-aerobic-exercise-guide',
				title: 'Cardio and intensity',
				quiz: [
					Q('How many minutes of moderate aerobic activity per week does the WHO recommend for adults?', ['30 to 60 minutes', '150 to 300 minutes', '75 to 100 minutes', '600 minutes or more'], 1, 'The WHO suggests 150 to 300 minutes of moderate (or 75 to 150 of vigorous) aerobic activity a week.'),
					Q('On the talk test, which describes moderate intensity?', ['You can sing easily', 'You can say only a few words at a time', 'You can talk but not sing', 'You cannot speak at all'], 2, 'At moderate intensity you can hold a conversation but not sing.'),
					Q('A rough estimate of maximum heart rate is:', ['100 plus age', '200 plus age', '180 minus age', '220 minus age'], 3, 'The common estimate is 220 minus your age. It is only approximate, so use it with the talk test.'),
					Q('What should you do if you feel chest pain or severe breathlessness while exercising?', ['Push through it', 'Drink water and speed up', 'Stop and seek medical attention', 'Ignore it if it passes quickly'], 2, 'Chest pain, fainting or severe breathlessness are warning signs that need medical attention.'),
				],
			},
			{
				lesson: 'mobility-flexibility-injury-prevention',
				title: 'Mobility and injury prevention',
				quiz: [
					Q('What is the difference between mobility and flexibility?', ['They are exactly the same', 'Mobility is active, controlled joint movement; flexibility is muscle length', 'Flexibility is strength; mobility is stamina', 'Mobility only applies to athletes'], 1, 'Flexibility is how far a muscle can lengthen, while mobility is a joint moving actively through its range with control.'),
					Q('Where are long static stretches best placed?', ['Right before maximal sprints', 'After exercise or in a separate session', 'Never', 'Only during the warm-up'], 1, 'Long static holds before power efforts may slightly reduce performance, so save them for after exercise.'),
					Q('How long should you typically hold a static stretch?', ['2 to 5 seconds', '15 to 30 seconds', '5 minutes', 'Until it hurts'], 1, 'Hold gentle tension for about 15 to 30 seconds and repeat two to four times.'),
					Q('Which situation calls for seeing a professional?', ['Mild soreness two days after a new activity', 'Feeling warm during a warm-up', 'Severe pain or being unable to bear weight', 'Mild stiffness after sitting'], 2, 'Severe pain, deformity or inability to bear weight need medical assessment.'),
				],
			},
			{
				lesson: 'nutrition-for-fitness-protein-carbs-fats',
				title: 'Nutrition for training',
				quiz: [
					Q('What is the general recommended protein intake for adults?', ['0.8 g per kg of body weight', '3 g per kg', '0.1 g per kg', '5 g per kg'], 0, 'The general RDA is 0.8 grams per kilogram per day, to prevent deficiency.'),
					Q('Active people commonly aim for roughly how much protein per kg per day?', ['0.2 to 0.4 g', '1.2 to 2.0 g', '4 to 6 g', 'None; protein is unnecessary'], 1, 'Sports nutrition statements commonly suggest about 1.2 to 2.0 g per kg for regular exercisers.'),
					Q('Which supplement has good evidence for improving strength gains?', ['Fat burners', 'Prohormones', 'Creatine monohydrate', 'Detox teas'], 2, 'Creatine monohydrate is well researched. Be wary of fat burners and prohormones.'),
					Q('What does the evidence say about a strict 30-minute "anabolic window" after training?', ['It is essential', 'Total daily protein and regular meals matter more', 'You must fast afterwards', 'Only carbohydrates count'], 1, 'There is no strict window; total daily intake and regular meals matter more.'),
				],
			},
			{
				lesson: 'build-a-workout-routine-and-recovery',
				title: 'Routine and recovery',
				quiz: [
					Q('What does SMART stand for in goal setting?', ['Simple, Measured, Active, Realistic, Timed', 'Specific, Measurable, Achievable, Relevant, Time-bound', 'Strong, Moving, Athletic, Ready, Trained', 'Steady, Maximal, Active, Rested, Tracked'], 1, 'A SMART goal is Specific, Measurable, Achievable, Relevant and Time-bound.'),
					Q('What is a "deload" week?', ['A week of maximum effort', 'A week of reduced volume or intensity', 'A week without sleep', 'A week of only stretching'], 1, 'A deload lowers training load for a week so the body can consolidate gains.'),
					Q('Which is a warning sign of overtraining?', ['Better sleep', 'Persistent fatigue and declining performance', 'Lower resting heart rate', 'Increased motivation'], 1, 'Persistent fatigue, poor sleep, irritability and falling performance can signal overtraining.'),
					Q('What helps keep a habit alive on very busy days?', ['Skipping the week', 'A short minimum version, such as a 10-minute walk', 'Doubling the next session', 'Waiting for more motivation'], 1, 'A minimum version keeps the routine going when time is short.'),
				],
			},
		],
	},
	{
		slug: 'ai-essentials',
		code: 'AIE',
		title: 'AI Essentials',
		tagline: 'Understand how AI works and how to use it wisely.',
		description:
			'From the basics of artificial intelligence and machine learning to large language models, healthcare applications and responsible, ethical use.',
		level: 'Beginner',
		category: 'AI',
		accent: 'navy',
		outcomes: [
			'Explain how AI, machine learning and deep learning relate',
			'Describe the machine learning workflow and common pitfalls',
			'Understand how large language models work and where they fail',
			'Recognise benefits and risks of AI in healthcare',
			'Apply a practical checklist for responsible AI use',
		],
		chapters: [
			{
				lesson: 'what-is-artificial-intelligence',
				title: 'What is AI?',
				quiz: [
					Q('How does machine learning relate to artificial intelligence?', ['It is a subset of AI', 'It is a competitor to AI', 'It is unrelated', 'It is another word for robotics'], 0, 'Machine learning is one way of achieving AI, where systems learn patterns from data.'),
					Q('Every AI system in use today is best described as:', ['Artificial general intelligence', 'Superintelligence', 'Narrow AI', 'Conscious AI'], 2, 'Current systems are designed for specific tasks, which is called narrow AI.'),
					Q('The term "artificial intelligence" was coined at which event?', ['The 1956 Dartmouth workshop', 'The 1997 Deep Blue match', 'The 2012 image recognition contest', 'The 2017 transformer paper'], 0, 'The term dates from the 1956 Dartmouth workshop.'),
					Q('Which statement about artificial general intelligence (AGI) is correct?', ['It already exists in smartphones', 'It is hypothetical and does not exist today', 'It is the same as machine learning', 'It was achieved in 1997'], 1, 'AGI refers to a hypothetical system that could perform any intellectual task a human can.'),
				],
			},
			{
				lesson: 'how-machine-learning-works',
				title: 'How machine learning works',
				quiz: [
					Q('In supervised learning, the model learns from:', ['Unlabelled data only', 'Labelled examples', 'Rewards in a game only', 'Random numbers'], 1, 'Supervised learning uses examples with correct answers (labels).'),
					Q('What is overfitting?', ['A model that is too simple', 'A model that memorises training data and performs poorly on new data', 'A model that trains too quickly', 'A model with too little data storage'], 1, 'An overfit model captures noise in the training data and fails to generalise.'),
					Q('What is the purpose of the test set?', ['To train the model', 'To give a final, unbiased check on unseen data', 'To tune hyperparameters', 'To clean the data'], 1, 'The test set is held back so you can measure performance on data the model has never seen.'),
					Q('In medical screening, which metric is often prioritised because missing a disease is costly?', ['Recall (sensitivity)', 'Download speed', 'Number of parameters', 'Training time'], 0, 'High recall means fewer true cases are missed.'),
				],
			},
			{
				lesson: 'large-language-models-and-generative-ai',
				title: 'LLMs and generative AI',
				quiz: [
					Q('At its core, a large language model repeatedly predicts:', ['The next token', 'The next image', 'Your location', 'The correct answer from a database'], 0, 'LLMs generate text by predicting the most likely next token, over and over.'),
					Q('What is a "hallucination" in a language model?', ['A slow response', 'Confident but incorrect or invented output', 'A blurry image', 'A security attack'], 1, 'Models can produce fluent text that is false, including invented facts or references.'),
					Q('What does retrieval-augmented generation (RAG) do?', ['Deletes training data', 'Searches a trusted knowledge base and gives passages to the model', 'Makes the model larger', 'Stops the model from answering'], 1, 'RAG grounds answers in retrieved documents, which reduces hallucination.'),
					Q('Which is good practice when using generative AI for important work?', ['Trust the first answer', 'Verify facts, numbers and citations', 'Enter confidential data freely', 'Avoid giving context'], 1, 'Always check outputs, especially for health, legal and financial matters.'),
				],
			},
			{
				lesson: 'ai-in-healthcare-and-medicine',
				title: 'AI in healthcare',
				quiz: [
					Q('AI tools in healthcare are generally designed to:', ['Replace doctors entirely', 'Support clinical judgement', 'Avoid using patient data', 'Work without validation'], 1, 'They support clinicians, who remain responsible for decisions.'),
					Q('Performance differences between groups most often arise when:', ['Training data under-represent some groups', 'The computer is old', 'Images are in colour', 'Staff use headphones'], 0, 'If training data underrepresent groups, the model may perform worse for them.'),
					Q('AlphaFold is known for predicting:', ['Weather', 'Protein structures from amino-acid sequences', 'Stock prices', 'Blood pressure'], 1, 'AlphaFold predicts protein structures and contributed to the 2024 Nobel Prize in Chemistry.'),
					Q('Should you rely on a chatbot for a medical diagnosis?', ['Yes, always', 'No, seek a qualified clinician', 'Only at night', 'Only for children'], 1, 'Language models can state incorrect medical information with confidence.'),
				],
			},
			{
				lesson: 'responsible-ai-ethics-bias-and-safe-use',
				title: 'Responsible AI',
				quiz: [
					Q('Who is responsible when an AI system makes a mistake?', ['The AI itself', 'The people and organisations that develop, deploy and use it', 'No one', 'The internet provider'], 1, 'Accountability rests with humans and organisations.'),
					Q('What is prompt injection?', ['Typing a prompt very fast', 'Malicious instructions hidden in content that hijack a language-model tool', 'A way to speed up training', 'A type of image filter'], 1, 'Attackers hide instructions in text or web pages to make a model follow them.'),
					Q('Which principle means people can monitor, challenge and override AI?', ['Human oversight', 'Data hoarding', 'Scalability', 'Automation bias'], 0, 'Human oversight is especially important in high-stakes decisions.'),
					Q('What should you avoid entering into AI tools you do not trust?', ['Public facts', 'Passwords, confidential data and sensitive personal information', 'Questions about weather', 'Recipes'], 1, 'Protect sensitive data and read the provider privacy policy.'),
				],
			},
		],
	},
	{
		slug: 'everyday-health-essentials',
		code: 'HLT',
		title: 'Everyday Health Essentials',
		tagline: 'Sleep, eat, move and prevent: the habits that matter most.',
		description:
			'A practical introduction to the pillars of everyday health: sleep, balanced eating, stress, hydration, and preventive checkups.',
		level: 'Beginner',
		category: 'Health',
		accent: 'green',
		outcomes: [
			'Know how much sleep you need and how to improve it',
			'Apply WHO guidance on fruit, vegetables, salt and sugar',
			'Use evidence-based techniques to manage stress',
			'Judge your hydration and adjust for heat and exercise',
			'Understand screenings, vaccinations and how to prepare for a checkup',
		],
		chapters: [
			{
				lesson: 'sleep-health-guide',
				title: 'Sleep',
				quiz: [
					Q('How much sleep do most adults need?', ['4 to 5 hours', '7 or more hours (most need 7 to 9)', '10 to 12 hours', 'It does not matter'], 1, 'Expert groups recommend seven or more hours for adults.'),
					Q('Which sleep stage is most important for physical recovery?', ['Deep sleep (N3)', 'Stage N1', 'Daydreaming', 'Napping only'], 0, 'Deep sleep supports physical recovery and is more common early in the night.'),
					Q('What is widely recommended as first-line treatment for chronic insomnia?', ['Sleeping tablets', 'Alcohol before bed', 'CBT for insomnia (CBT-I)', 'Energy drinks'], 2, 'CBT-I often works better in the long term than sleeping pills.'),
					Q('Which habit helps improve sleep?', ['Irregular bedtimes', 'A regular schedule, including weekends', 'Late caffeine', 'Large late meals'], 1, 'A consistent schedule anchors your body clock.'),
				],
			},
			{
				lesson: 'healthy-eating-balanced-diet',
				title: 'Balanced diet',
				quiz: [
					Q('The WHO recommends at least how many grams of fruit and vegetables a day?', ['100 g', '250 g', '400 g', '1,000 g'], 2, 'At least 400 grams a day, not counting potatoes, sweet potatoes and cassava.'),
					Q('What is the WHO daily salt limit for adults?', ['Less than 5 grams', 'Less than 20 grams', 'Less than 50 grams', 'There is no limit'], 0, 'Less than 5 grams of salt (about a teaspoon) a day.'),
					Q('WHO suggests free sugars should be below what share of total energy?', ['10 percent', '40 percent', '60 percent', '90 percent'], 0, 'Below 10 percent, with extra benefit below 5 percent.'),
					Q('On the balanced plate method, about half the plate should be:', ['Meat', 'Vegetables and fruit', 'Fried food', 'Sweets'], 1, 'About half vegetables and fruit, a quarter whole grains, and a quarter protein.'),
				],
			},
			{
				lesson: 'stress-management-guide',
				title: 'Stress',
				quiz: [
					Q('Which hormones are released as part of the stress response?', ['Adrenaline and cortisol', 'Insulin and thyroxine', 'Melatonin only', 'Oestrogen only'], 0, 'Adrenaline and cortisol prepare the body to act.'),
					Q('Why is chronic stress harmful?', ['It is short and mild', 'The stress response stays switched on for weeks or months', 'It improves immunity', 'It lowers blood pressure'], 1, 'Prolonged activation is linked to heart, digestive, sleep and mental health problems.'),
					Q('Which breathing approach helps activate the body\'s calming response?', ['Longer out-breaths than in-breaths', 'Holding your breath', 'Breathing as fast as possible', 'Only breathing through the mouth'], 0, 'Slow breathing with longer exhales helps calm the body.'),
					Q('When should you seek professional help for stress?', ['Never', 'When it lasts for weeks and interferes with daily life', 'Only before exams', 'Only if others notice'], 1, 'Persistent or overwhelming stress deserves professional support.'),
				],
			},
			{
				lesson: 'hydration-how-much-water-do-you-need',
				title: 'Hydration',
				quiz: [
					Q('A common reference for total daily water intake (including food) is about:', ['0.5 L for everyone', '3.7 L for men and 2.7 L for women', '10 L for everyone', '1 glass'], 1, 'The US National Academies suggest about 3.7 L for men and 2.7 L for women from all drinks and food.'),
					Q('What colour of urine usually suggests good hydration?', ['Dark amber', 'Pale yellow', 'Brown', 'Bright orange'], 1, 'Pale yellow is a practical guide; dark amber suggests you need more fluid.'),
					Q('What is hyponatraemia?', ['High blood sugar', 'Low blood sodium from drinking very large amounts of water', 'A skin condition', 'High blood pressure'], 1, 'It is uncommon but can be dangerous. Drink to thirst and do not force large volumes.'),
					Q('Does moderate coffee intake dehydrate most people?', ['Yes, severely', 'No, it contributes to daily fluid intake', 'Only in winter', 'Only with sugar'], 1, 'In moderate amounts, coffee counts toward fluids.'),
				],
			},
			{
				lesson: 'preventive-health-checkups-and-screenings',
				title: 'Preventive care',
				quiz: [
					Q('Secondary prevention means:', ['Stopping disease before it starts', 'Finding disease early, often through screening', 'Reducing complications of existing disease', 'Avoiding all tests'], 1, 'Secondary prevention detects disease early, before symptoms.'),
					Q('Tetanus and diphtheria boosters are commonly given about how often?', ['Every year', 'Every 10 years', 'Every 50 years', 'Never'], 1, 'They are commonly repeated about every ten years, but follow your national schedule.'),
					Q('Which is a drawback of screening?', ['It never finds anything', 'False positives can lead to extra tests and worry', 'It is always harmful', 'It replaces vaccines'], 1, 'Screening can produce false positives and false negatives.'),
					Q('Why tell your doctor about family history?', ['It is not useful', 'Screening may start earlier or happen more often', 'It cancels vaccines', 'It changes your blood type'], 1, 'Family history can change when and how often you are screened.'),
				],
			},
		],
	},
	{
		slug: 'medicine-explained',
		code: 'MED',
		title: 'Medicine Explained: Common Conditions and Tests',
		tagline: 'Clear explanations of diabetes, blood pressure, antibiotics, vaccines and blood tests.',
		description:
			'Learn how common conditions, medicines and tests work, in plain language, so you can ask better questions and make informed decisions with your healthcare team.',
		level: 'Beginner',
		category: 'Medicine',
		accent: 'navy',
		outcomes: [
			'Describe how type 2 diabetes develops and is diagnosed',
			'Read blood pressure numbers and know how hypertension is managed',
			'Use antibiotics responsibly and understand resistance',
			'Explain how vaccines train the immune system',
			'Interpret the purpose of common blood tests',
		],
		chapters: [
			{
				lesson: 'type-2-diabetes-guide',
				title: 'Type 2 diabetes',
				quiz: [
					Q('What is the core problem in type 2 diabetes?', ['The body cannot digest protein', 'Insulin resistance and insufficient insulin, so glucose builds up in the blood', 'Too little salt', 'Too much vitamin C'], 1, 'Cells respond poorly to insulin, and the pancreas may not keep up.'),
					Q('An HbA1c at which level indicates diabetes?', ['Below 5.7%', '5.7% to 6.4%', '6.5% or higher', 'It is not used'], 2, 'HbA1c of 6.5% or higher is a diagnostic threshold for diabetes.'),
					Q('Which is a possible complication of long-term high blood sugar?', ['Improved vision', 'Kidney disease', 'Stronger nerves', 'Lower infection risk'], 1, 'High glucose damages blood vessels and nerves, affecting kidneys, eyes, nerves and feet.'),
					Q('At diagnosis, many people with type 2 diabetes have:', ['Severe symptoms always', 'No symptoms for years', 'Only skin problems', 'Fever'], 1, 'Many people have no symptoms early on, which is why screening matters.'),
				],
			},
			{
				lesson: 'high-blood-pressure-hypertension-guide',
				title: 'High blood pressure',
				quiz: [
					Q('Why is hypertension called a "silent" condition?', ['It only affects older people', 'It usually causes no symptoms', 'It only happens at night', 'It cannot be treated'], 1, 'Most people feel nothing, so regular measurement is essential.'),
					Q('What does systolic pressure measure?', ['Pressure between heartbeats', 'Pressure when the heart beats', 'Heart rate', 'Oxygen level'], 1, 'Systolic is the top number: pressure when the heart beats.'),
					Q('What is the WHO daily salt target?', ['Less than 5 grams of salt', 'At least 20 grams', 'Exactly 50 grams', 'No target'], 0, 'Less than 5 grams of salt (about 2 grams of sodium) a day.'),
					Q('A diagnosis of hypertension is normally based on:', ['A single reading', 'Repeated readings', 'How you feel', 'Your age only'], 1, 'Blood pressure varies, so repeated clinic or home readings are used.'),
				],
			},
			{
				lesson: 'antibiotics-and-antibiotic-resistance',
				title: 'Antibiotics',
				quiz: [
					Q('Antibiotics work against:', ['Viruses', 'Bacteria', 'All germs', 'Allergies'], 1, 'They have no effect on viruses.'),
					Q('Which illness is NOT helped by antibiotics?', ['The common cold', 'Bacterial pneumonia', 'Strep throat', 'A bacterial urinary infection'], 0, 'Colds and flu are viral, so antibiotics do not help.'),
					Q('Antibiotic resistance occurs when:', ['Your body gets used to the drug', 'Bacteria change so antibiotics no longer kill them', 'The medicine expires', 'You take it with water'], 1, 'It is the bacteria that become resistant, not the person.'),
					Q('Should you use leftover antibiotics or share them?', ['Yes, to save money', 'No, use only when prescribed for you', 'Yes, for colds', 'Only with food'], 1, 'Never use leftovers or share antibiotics.'),
				],
			},
			{
				lesson: 'how-vaccines-work',
				title: 'Vaccines',
				quiz: [
					Q('A vaccine teaches the immune system using:', ['The full disease', 'A harmless antigen (piece, weakened form, or instructions to make one)', 'Antibiotics', 'Vitamins'], 1, 'The antigen lets the immune system learn without causing the disease.'),
					Q('What is herd immunity?', ['When one person is immune', 'When enough people are immune that spread is limited, protecting others', 'A farm vaccine', 'A type of antibody'], 1, 'It indirectly protects people who cannot be vaccinated.'),
					Q('What do mRNA vaccines provide?', ['Instructions for cells to briefly make a harmless antigen', 'A live virus', 'Antibiotics', 'Hormones'], 0, 'mRNA vaccines deliver instructions, not the virus.'),
					Q('Which are common vaccine side effects?', ['Sore arm and mild fever', 'Permanent illness', 'Hair loss', 'Loss of immunity'], 0, 'Most side effects are mild and short-lived.'),
				],
			},
			{
				lesson: 'understanding-common-blood-tests',
				title: 'Blood tests',
				quiz: [
					Q('Why should results be interpreted with your clinician?', ['Reference ranges differ between laboratories and people', 'Results are random', 'Doctors do not use them', 'Only machines can read them'], 0, 'Ranges vary by lab, age and sex, and context matters.'),
					Q('HbA1c reflects:', ['Blood sugar right now only', 'Average blood sugar over about three months', 'Cholesterol', 'Kidney function'], 1, 'It gives an average of about three months.'),
					Q('What does eGFR estimate?', ['How well the kidneys filter blood', 'Heart rate', 'Vitamin levels', 'Lung capacity'], 0, 'eGFR is calculated from creatinine, age and sex.'),
					Q('A high TSH most often suggests:', ['An overactive thyroid', 'An underactive thyroid', 'Anaemia', 'Low blood pressure'], 1, 'High TSH often suggests an underactive thyroid. Your clinician confirms with further tests.'),
				],
			},
		],
	},
	{
		slug: 'quantum-computing-basics',
		code: 'QNT',
		title: 'Quantum Computing Basics',
		tagline: 'Qubits, superposition, encryption and what quantum computers can do today.',
		description:
			'A plain-English introduction to quantum computing: the core ideas, the threat to encryption, and a realistic view of today\'s technology.',
		level: 'Beginner',
		category: 'Technology',
		accent: 'orange',
		outcomes: [
			'Explain qubits, superposition, interference and entanglement',
			'Describe why quantum hardware is hard to build',
			'Understand the impact on encryption and post-quantum standards',
			'Separate quantum computing facts from myths',
		],
		chapters: [
			{
				lesson: 'what-is-quantum-computing',
				title: 'What is quantum computing?',
				quiz: [
					Q('What is the basic unit of quantum information?', ['Bit', 'Qubit', 'Byte', 'Pixel'], 1, 'A qubit is the quantum version of a bit.'),
					Q('Which statement is true?', ['Quantum computers will replace laptops', 'Quantum computers are specialised machines for particular problems', 'Quantum computers are faster at everything', 'Quantum computers are only theoretical'], 1, 'They are specialised tools, more like scientific instruments.'),
					Q('What is decoherence?', ['Qubits losing their information because of disturbances', 'A programming language', 'A type of encryption', 'Cooling a chip'], 0, 'Heat, vibration or stray signals can destroy the information qubits hold.'),
					Q('Why is error correction needed?', ['To make results reliable using many physical qubits per logical qubit', 'To reduce electricity bills', 'To speed up Wi-Fi', 'To cool the room'], 0, 'Many physical qubits are combined to make one dependable logical qubit.'),
				],
			},
			{
				lesson: 'qubits-superposition-entanglement-explained',
				title: 'Qubits, superposition and entanglement',
				quiz: [
					Q('When you measure a qubit you get:', ['A plain 0 or 1', 'Both values at once', 'A number between 0 and 1', 'Nothing'], 0, 'Measurement gives a definite 0 or 1, with probabilities set by the amplitudes.'),
					Q('Describing the state of n qubits requires how many amplitudes?', ['n', '2 times n', '2 to the power of n', 'n squared'], 2, 'The number of amplitudes doubles with every added qubit.'),
					Q('Entanglement cannot be used to:', ['Link qubits as one system', 'Send messages faster than light', 'Create correlated results', 'Run quantum algorithms'], 1, 'Individual results look random, and the correlation only appears when results are compared.'),
					Q('What does interference do in a quantum algorithm?', ['Adds noise', 'Makes wrong answers cancel and correct answers more likely', 'Cools the qubits', 'Copies data'], 1, 'Algorithms arrange amplitudes so paths to wrong answers cancel.'),
				],
			},
			{
				lesson: 'can-quantum-computers-break-encryption',
				title: 'Quantum computers and encryption',
				quiz: [
					Q('Which quantum algorithm threatens RSA and elliptic-curve cryptography?', ['Grover\'s algorithm', 'Shor\'s algorithm', 'Dijkstra\'s algorithm', 'Euclid\'s algorithm'], 1, 'Shor\'s algorithm can factor large numbers efficiently on a large, reliable quantum computer.'),
					Q('What does "harvest now, decrypt later" mean?', ['Collecting crops', 'Recording encrypted data now to decrypt it when quantum computers arrive', 'Deleting old data', 'Buying new computers'], 1, 'It is why long-lived secrets are protected early.'),
					Q('Which NIST post-quantum standard is for establishing shared keys?', ['ML-KEM (FIPS 203)', 'AES-128', 'MD5', 'RSA-2048'], 0, 'ML-KEM (FIPS 203) is for key establishment.'),
					Q('How is symmetric encryption such as AES-256 considered?', ['Completely broken', 'Still strong, with longer keys as a defence', 'Obsolete', 'Only for printers'], 1, 'Grover\'s algorithm gives only a modest speed-up, so long keys remain strong.'),
				],
			},
			{
				lesson: 'what-can-quantum-computers-do-today',
				title: 'Uses and limits today',
				quiz: [
					Q('Today\'s quantum computers are often described as:', ['Noisy', 'Perfect', 'Obsolete', 'Free of errors'], 0, 'They are small, noisy and mostly experimental.'),
					Q('Which area is considered especially promising?', ['Simulating molecules and materials', 'Replacing word processors', 'Streaming video', 'Printing'], 0, 'Chemistry and materials are natural quantum systems to simulate.'),
					Q('Which is a common myth?', ['Quantum computers are fragile', 'Quantum computers will replace regular computers', 'Qubits can be built in several ways', 'Error correction is a major goal'], 1, 'They are specialised and will work alongside classical computers.'),
					Q('Which free library can you use to start programming quantum circuits?', ['Qiskit', 'Photoshop', 'Excel', 'Notepad'], 0, 'Qiskit is a free Python library with simulators.'),
				],
			},
		],
	},
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
