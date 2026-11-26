export const projectSource = {
  veriai: {
    excerpt:
      'similarities = [_cosine_similarity(claim_emb, emb) for emb in chunk_embs]\nbest_sim_idx = int(np.argmax(similarities))\nbest_sim = float(similarities[best_sim_idx])\nbest_chunk = evidence_chunks[best_sim_idx]',
    label: 'Select the evidence passage with the highest cosine similarity.',
    href: 'https://github.com/faizanalam-1457/AI-Hallucination-Detector/blob/6d3cfd1ce4bbf89d595f89a4beab0905e46279af/src/verification/adaptive_checker.py#L123-L126',
  },
  'hr-policy-rag-assistant': {
    excerpt:
      'matching_chunks = retriever.invoke(question)\nreturn "\\n\\n".join(chunk.page_content for chunk in matching_chunks)',
    label: 'Retrieve relevant policy chunks and pass their text to the agent.',
    href: 'https://github.com/faizanalam-1457/HR-POLICY-RAG-ASSISTANT/blob/b25c74d636e330eecca0d205a425b5514e693958/Basic-Rag/hr_assistant/tools.py#L13-L14',
  },
  'drowsiness-detection': {
    excerpt: 'results = model(frame)',
    label: 'Run inference on a webcam frame in the public YOLOv5 notebook.',
    href: 'https://github.com/faizanalam-1457/Drowsiness-Detection-System/blob/b1542eb4fcabbb908bb89a191e2681996bf5d043/Drowsiness%20Detection%20Tutorial.ipynb',
  },
} as const;
