<p align="center"><img src="gorseller/kapak.png" alt="Send to AI" width="100%"></p>

# Send to AI

**English** | [Türkçe](README.tr.md)

Send to AI is a Chrome extension, previously called TTL - Text to LLM. Select text on any web page, right-click and choose what you want. The extension types the text into an AI page together with your prompt and sends it. No copying, no switching tabs, no API key.

![The extension's menu open on selected text, with Summarize highlighted](gorseller/en-1-menu.png)

**Install:** [Chrome Web Store](https://chromewebstore.google.com/detail/cfphfehgjibgbjaocpeddpncjihadcpj)

[User guide](https://sdertli.github.io/StAI/1.4/) | [Privacy policy](https://sdertli.github.io/StAI/gizlilik/) | [Report a problem](https://github.com/sdertli/StAI/issues)

## How it works

1. Select text on any page.
2. Right-click and choose an action: Translate, Summarize, Explain simply, Proofread, Draft a reply or Fact check.
3. The answer appears on the AI page, in your own account.

![The article on the left, the AI chat with the sent text and its answer on the right](gorseller/en-2-answer.png)

Right-click again for Chrome's own menu.

## Send the same text to another AI

Each action goes to your default AI. For a second opinion, pick another one just for that text.

![The Use another AI submenu, with Claude and Summarize highlighted](gorseller/en-4-other-ai.png)

Works with ChatGPT, Claude, Gemini, Copilot, Grok, Perplexity, DeepSeek, Mistral and Qwen. You can add any other chat site by typing its address.

## Write a prompt on the spot

Press `Alt+Q` to see the text, choose an action with keys 1-9 or type your own prompt.

![The window over an article, showing the selected text, a typed question and the list of actions](gorseller/en-5-window.png)

## Make the actions yours

Every action has its own prompt, icon, shortcut and AI site. Keep the ones you use most in the main menu and the rest in a submenu. The settings show exactly what will be typed.

![The settings page, editing the prompt of the Draft a reply action](gorseller/en-3-prompts.png)

These variables can be used in a prompt:

| Variable | Replaced with |
| --- | --- |
| `{text}` | The text you selected |
| `{language}` | The target language, which starts as Chrome's own language |
| `{language2}` | The language to use when the text is already in the target language |
| `{title}` | The title of the page |
| `{url}` | The address of the page |

## One chat or a new one

Each action has a Chat setting: a new chat every time, a chat shared with your other actions, or a chat of its own that continues even after you close it. **New chat** starts over. Only the address of the chat is saved, in your browser.

## Shortcuts

| Keys | What they do |
| --- | --- |
| `Alt+Q` | Open the window |
| `Alt+W` | Send the selected text with the default action right away |
| Your own | Give any action its own keys under Settings, Shortcuts |

## Privacy

- The text you select is sent only when you choose an action, and only to the AI site you chose.
- The extension has no server. Your text and settings never go to the developer.
- On first run it shows what information it uses and does nothing until you accept.
- Access to all sites is optional. It is requested only for the menu on the first right-click, the selection bubble and action shortcuts.

The full text is in the [privacy policy](https://sdertli.github.io/StAI/gizlilik/).

## Language

The interface is in English and Turkish. It opens in Turkish if Chrome is in Turkish and in English otherwise. You can change it in the settings.

## About this repository

It holds the animated user guide (one folder per version), a copy of the privacy policy (`gizlilik/`) and the pictures on this page. The extension's source code is not here.

Send to AI is an independent extension. It is not affiliated with, endorsed by or sponsored by the AI services named here.
