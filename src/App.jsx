/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';

export default function App() {
  // State for the input text, vocabulary, encoded tokens, and decoded text
  const [inputText, setInputText] = useState('');
  const [vocabulary, setVocabulary] = useState(new Map());
  const [specialTokens, setSpecialTokens] = useState(['<BOS>', '<EOS>', '<PAD>', '<UNK>']);
  const [encodedTokens, setEncodedTokens] = useState([]);
  const [decodedText, setDecodedText] = useState('');
  const [hoveredToken, setHoveredToken] = useState(null);

  // Function to learn the vocabulary from the input text
  const learnVocabulary = (text) => {
    // Add special tokens to the vocabulary first
    const newVocab = new Map();
    specialTokens.forEach((token, index) => newVocab.set(token, index));
    let nextIndex = specialTokens.length;

    // Split the text into words and add them to the vocabulary
    // we'll split by spaces and punctuation.
    const words = text.toLowerCase().match(/\b\w+\b|\S/g) || [];
    words.forEach(word => {
      if (!newVocab.has(word)) {
        newVocab.set(word, nextIndex);
        nextIndex++;
      }
    });

    setVocabulary(newVocab);
    return newVocab;
  };

  // Function to encode the input text
  const encode = (text, vocab) => {
    const encoded = [];
    const words = text.toLowerCase().match(/\b\w+\b|\S/g) || [];
    words.forEach(word => {
      // Use the learned vocabulary to get token IDs
      // If a word is not in the vocab, use the <UNK> (unknown) token ID
      const tokenId = vocab.get(word) || vocab.get('<UNK>');
      encoded.push(tokenId);
    });
    return encoded;
  };

  // Function to decode the tokens back to text
  const decode = (tokens, vocab) => {
    // Invert the vocabulary map for easy lookup
    const invertedVocab = new Map([...vocab.entries()].map(([key, value]) => [value, key]));
    const decodedWords = tokens.map(tokenId => {
      // Look up the token ID and return the word
      return invertedVocab.get(tokenId) || '<UNK>';
    });
    // Join the words back into a string
    return decodedWords.join(' ');
  };

  // This effect runs whenever the input text changes
  useEffect(() => {
    if (inputText.length > 0) {
      const newVocab = learnVocabulary(inputText);
      const newEncodedTokens = encode(inputText, newVocab);
      const newDecodedText = decode(newEncodedTokens, newVocab);
      setEncodedTokens(newEncodedTokens);
      setDecodedText(newDecodedText);
    } else {
      // Clear all state if the input is empty
      setVocabulary(new Map());
      setEncodedTokens([]);
      setDecodedText('');
    }
  }, [inputText, specialTokens]);

  // Helper function to get the word at a specific index
  const getWordAtIndex = (text, tokenIndex) => {
    const words = text.toLowerCase().match(/\b\w+\b|\S/g) || [];
    return words[tokenIndex] || '';
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 font-sans antialiased flex flex-col items-center">
      <div className="max-w-4xl w-full bg-gray-800 rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-6">
          Tokenizer Playground
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Type or paste text below to see how it's tokenized. Hover over tokens to highlight words!
        </p>

        {/* Input Text Area */}
        <div className="mb-8">
          <textarea
            className="w-full h-40 p-4 rounded-xl border border-gray-700 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 resize-none"
            placeholder="Paste your text here to tokenize..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>

        {/* Tokenization Output */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Encoded Tokens */}
          <div className="p-6 bg-gray-700 rounded-xl shadow-inner">
            <h2 className="text-xl font-bold text-white mb-4">Encoded Tokens</h2>
            <div className="flex flex-wrap gap-2">
              {encodedTokens.length > 0 ? (
                encodedTokens.map((token, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer
                      ${hoveredToken === index
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-gray-600 text-gray-300 hover:bg-purple-600'
                      }`
                    }
                    onMouseEnter={() => setHoveredToken(index)}
                    onMouseLeave={() => setHoveredToken(null)}
                  >
                    {token}
                  </span>
                ))
              ) : (
                <p className="text-gray-400 italic">No tokens to display. Enter some text!</p>
              )}
            </div>
          </div>

          {/* Original Text with Highlighting */}
          <div className="p-6 bg-gray-700 rounded-xl shadow-inner">
            <h2 className="text-xl font-bold text-white mb-4">Original Text</h2>
            <div className="text-lg leading-relaxed">
              {inputText.length > 0 ? (
                inputText.toLowerCase().match(/\b\w+\b|\S/g)?.map((word, index) => (
                  <span
                    key={index}
                    className={`
                      ${hoveredToken === index ? 'bg-purple-500 text-white rounded-md px-1 py-0.5' : ''}
                      transition-colors duration-200
                    `}
                    onMouseEnter={() => setHoveredToken(index)}
                    onMouseLeave={() => setHoveredToken(null)}
                  >
                    {word}{' '}
                  </span>
                ))
              ) : (
                <p className="text-gray-400 italic">Enter text to see it highlighted here.</p>
              )}
            </div>
          </div>
        </div>

        {/* Decoded Text and Vocabulary */}
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          {/* Decoded Text Output */}
          <div className="p-6 bg-gray-700 rounded-xl shadow-inner">
            <h2 className="text-xl font-bold text-white mb-4">Decoded Text</h2>
            <p className="text-gray-300 leading-relaxed italic">{decodedText || 'Decoded text will appear here.'}</p>
          </div>

          {/* Vocabulary List */}
          <div className="p-6 bg-gray-700 rounded-xl shadow-inner max-h-80 overflow-y-auto custom-scrollbar">
            <style jsx>{`
              .custom-scrollbar::-webkit-scrollbar {
                width: 8px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: #4b5563; /* gray-600 */
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #a855f7; /* purple-500 */
                border-radius: 10px;
              }
            `}</style>
            <h2 className="text-xl font-bold text-white mb-4">Vocabulary ({vocabulary.size})</h2>
            <ul className="space-y-2">
              {[...vocabulary.entries()].map(([word, id]) => (
                <li key={id} className="flex items-center justify-between text-gray-300 text-sm">
                  <span className="font-mono bg-gray-600 rounded-full px-3 py-1">{word}</span>
                  <span className="font-bold text-purple-400">{id}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
