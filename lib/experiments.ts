export const experiments = [
  [
    'Hallucination detection',
    'hallucination-detection',
    'veriai',
    'Compare claims with fictional source excerpts.',
  ],
  [
    'RAG pipeline',
    'rag-pipeline',
    'hr-policy-rag-assistant',
    'Inspect similarity scores and retrieved policy context.',
  ],
  ['Neural network', 'neural-network', 'veriai', 'Watch an illustrative signal flow through layers.'],
  [
    'Embedding similarity',
    'embedding-similarity',
    'hr-policy-rag-assistant',
    'Compare vector directions and calculate cosine similarity.',
  ],
  ['Model evaluation', 'model-evaluation', 'veriai', 'Explore precision, recall, accuracy, and F1.'],
  [
    'Confusion matrix',
    'confusion-matrix',
    'veriai',
    'Edit classification counts and interpret error types.',
  ],
  [
    'Computer vision',
    'computer-vision',
    'drowsiness-detection',
    'Adjust an Eye Aspect Ratio threshold over simulated frames.',
  ],
  [
    'Gesture recognition',
    'gesture-recognition',
    'hand-gesture-web-controller',
    'Explore simulated landmarks and example controls.',
  ],
  [
    'Text to speech',
    'text-to-speech',
    'pdf-to-audiobook',
    'Listen to a public sample using device speech synthesis.',
  ],
  ['Algorithms', 'algorithms', 'veriai', 'Step through a sorting algorithm and inspect its invariants.'],
  [
    'Threat modeling',
    'threat-model',
    'expense-tracker',
    'Explore defensive design choices for a sample application.',
  ],
] as const;
export type Experiment = (typeof experiments)[number][1];
