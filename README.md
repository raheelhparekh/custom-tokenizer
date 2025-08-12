# 🚀 Tokenizer Playground

A simple, interactive web application built with **React** and **Tailwind CSS** that demonstrates the core concepts of a custom tokenizer. Users can paste text, and the application will dynamically learn a vocabulary, encode the text into token IDs, and decode it back. The playground also features real-time highlighting to visually link tokens to their corresponding words in the original text.

---

## ✨ Features

- **Custom Tokenizer:** Learns a unique vocabulary from user-provided text.
- **Special Token Support:** Automatically includes common special tokens (`<BOS>`, `<EOS>`, `<PAD>`, `<UNK>`).
- **Live Encoding/Decoding:** Instantly converts text to token IDs and back to text.
- **Visual Highlighting:** Hovering over an encoded token highlights the corresponding word in the original text.
- **Interactive UI:** A clean and responsive user interface built with Tailwind CSS.

---

## 🖼️ Demo & Screenshots

The Tokenizer Playground is a live web application that provides a hands-on experience. The interface is divided into key sections to make the tokenization process transparent.

### Main Interface  
The main screen features a central text area for input. Below it, you'll see a list of **Encoded Tokens** (the numerical IDs) and the **Original Text** where words are highlighted. The vocabulary list and decoded text are shown at the bottom.

### Highlighting in Action  
When you hover over a token ID (e.g., `4`), the corresponding word in the original text (e.g., `"hello"`) is instantly highlighted with a colored background. This visual feedback makes it clear how the text is being broken down and mapped to its numerical representation.

![Tokenizer Playground](./public/tokenizer.webp)

---


