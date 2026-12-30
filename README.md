<p align="center"><img src="gorseller/kapak.png" alt="TTL" width="100%"></p>

# TTL - Text to LLM

**English** | [Türkçe](README.tr.md)

TTL is a Chrome extension. Select text on any web page, right-click and choose what you want. TTL types the text into an AI page together with your prompt and sends it. No copying, no switching tabs, no API key.

![TTL's menu open on selected text, with Summarize highlighted](gorseller/en-1-menu.png)

**Install:** TTL is being reviewed for the Chrome Web Store. The link will be added here once it is published.

[User guide](https://sdertli.github.io/ttl/1.3/) | [Privacy policy](https://zfdigital.com/ttl/gizlilik) | [Report a problem](https://github.com/sdertli/ttl/issues)

## How it works

1. Select text on any page.
2. Right-click and choose an action: Translate, Summarize, Explain simply, Proofread, Draft a reply or Fact check.
3. The answer appears on the AI page, in your own account.

Right-click again for Chrome's own menu.

## Send the same text to another AI

Each action goes to your default AI. For a second opinion, pick another one just for that text.

![The Use another AI submenu, with Claude and Summarize highlighted](gorseller/en-2-other-ai.png)

Works with ChatGPT, Claude, Gemini, Copilot, Grok, Perplexity, DeepSeek, Mistral and Qwen. You can add any other chat site by typing its address.

## Write a prompt on the spot

Press `Alt+Q` to see the text, choose an action with keys 1-9 or type your own prompt.

![The TTL window next to an article, showing the selected text and the list of actions](gorseller/en-3-window.png)

## Make the actions yours

Every action has its own prompt, icon, shortcut and AI site. Keep the ones you use most in the main menu and the rest in a submenu. The settings show exactly what will be typed.

![The settings page, editing the prompt of the Draft a reply action](gorseller/en-4-settings.png)

These variables can be used in a prompt:

| Variable | Replaced with |
| --- | --- |
| `{text}` | The text you selected |
| `{language}` | The target language, which starts as Chrome's own language |
| `{language2}` | The language to use when the text is already in the target language |
| `{title}` | The title of the page |
| `{url}` | The address of the page |

## Shortcuts

| Keys | What they do |
| --- | --- |
| `Alt+Q` | Open the TTL window |
| `Alt+W` | Send the selected text with the default action right away |
| Your own | Give any action its own keys under Settings, Shortcuts |

## Privacy

- The text you select is sent only when you choose an action, and only to the AI site you chose.
- TTL has no server. Your text and settings never go to the developer.
- On first run TTL shows what information it uses and does nothing until you accept.
- Access to all sites is optional. It is requested only for the menu on the first right-click, the selection bubble and action shortcuts.

The full text is in the [privacy policy](https://zfdigital.com/ttl/gizlilik).

## Language

The interface is in English and Turkish. It opens in Turkish if Chrome is in Turkish and in English otherwise. You can change it in the settings.

## About this repository

It holds the animated user guide (`1.1/`, `1.3/`), a copy of the privacy policy (`gizlilik/`) and the pictures on this page. The extension's source code is not here.

TTL is an independent extension. It is not affiliated with, endorsed by or sponsored by the AI services named here.
