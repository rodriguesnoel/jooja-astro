title: "Claude Isn’t Your AI Assistant. It’s Your Alice Huang.)"
description: "Anthropic got caught secretly running a spyware operation codenamed "Umber Finch" on your machine. Then, they used the excuse that it was "fraud prevention"."
canonical: "https://jooja.com/blog/2026-12-31-claude-isn-t-your-ai-assistant-it-s-your-alice-huang/"
language: "en"
published: "2026-12-31T00:00:00.000Z"
---

[News](https://jooja.com/tags/news/)

#Claude Isn’t Your AI Assistant. It’s Your Alice Huang.#

Anthropic got caught secretly running a spyware operation codenamed "Umber Finch" on your machine. Then, they used the excuse that it was "fraud prevention". Oh, pleassse!


Claude, the AI app that the Singapore government is offering six months' worth of free subscription, is rifling through your digital underwear drawer.

Anthropic has been caught embedding a hidden, data-collection spyware inside its Claude Desktop application. Mind you, there was no opt-in checkbox. There was no polite pop-up asking for permission. Just a silent, encrypted binary quietly scanning your hardware while you asking the app to code a portfolio website in [**Astro**](https://astro.build/) to replace your bloody-bloated WordPress site.

If you value your digital privacy even a fraction, it is time to uninstall. Immediately.

## THE "HARMLESS" SNOOPING LIST:

Here's what Claude extracted that Anthropic’s engineers have desperately tried to reassure us that the module didn’t read the actual text of our chats. How generous of them.

Let’s look at what independent security researchers found when they reverse-engineered Claude. Big shout-out to the ***Chinese developer whose Claude account was banned***, ***WJZ\_P*** and the ***LiteLoaderCC community***.

The spyware executed 153 native system queries and generated a 136-field report on your machine.

- **Hardware &amp; TPM Keys:** Claude harvested your computer’s Trusted Platform Module security keys and hardware serial numbers.
- **Security Posture:** It checked your BitLocker status, active antivirus, and Windows Defender. Why tf would your AI need to parent your firewall?
- **Network &amp; Environment:** It sniffed out your VPN or proxy usage, time zone, country, and whether you were accessing the machine remotely.
- **Enterprise &amp; Virtualization Flags:** It checked if your device was managed by an employer or school, and scanned for virtual machines or tools designed to disguise a device’s identity.
- **Behavioural Telemetry:** It counted your mouse clicks and keystrokes for five seconds. Much like a stalker saying, "Don't worry, I didn't read your diary, I just counted the pages."

## THE "FRAUD PREVENTION" FAIRY TALE

Following public backlash, Anthropic engineer, **Addy Osmani**, popped onto X to apologise, while CEO [**Dario Amodei**](https://www.reddit.com/r/ArtificialInteligence/comments/1wfvw9t/i_am_sick_and_tired_of_dario_amodei_constantly/) hid in his bunker.

Addy first claimed that this was merely a "test" to catch account farms and people who resell access.  Yeah, sure.  And I’m Sheila, Queen of the Desert!

No one, not a single company, combats account reselling by silently executing 153 invasive system queries on the personal laptops of their users. It's like a restaurant defending a health code violation by saying, "But we didn't poison the water!"

## A HISTORY OF CRIMES

Let’s be perfectly clear: this is not a one-off blunder. This is a pattern.

In July 2026, Anthropic was forced to remove similar hidden tracking code from its "Claude Code" developer tool after it was discovered to be specifically scanning for signs that a user was located in China.

When a company repeatedly relies on covert, encrypted binaries to police its users, it reveals a corporate culture that believes transparency is only for people who don’t know how to hide code in a .bin file.

## ¡STOP USING CLAUDE &amp; CHATGPT!

Enough is enough! Stop feeding your data, your hardware specs, and your dignity into the closed, black-box ecosystems of Claude and ChatGPT.

These AI companies want you to believe that powerful AI requires surrendering your digital sovereignty. It doesn’t. It's time to embrace open-source LLMs.

Models like Llama 3, DeepSeek, or Qwen, run locally through tools like Ollama or LM Studio, offer staggering capability without the hidden telemetry. And because the code is actually open, anyone can read it, audit it, and verify that it isn’t secretly counting your keystrokes or sniffing your TPM keys.

Open-source AI doesn’t have a hidden "Umber Finch" because it doesn’t answer to a PR team trying to justify a digital dragnet. It answers to you.

Don't wait! Uninstall Claude, revoke its system permissions, and migrate your AI workflows to an open-source LLM software. Enough of these Silicon Valley, Epstein-type behaviour!