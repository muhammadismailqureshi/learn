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
