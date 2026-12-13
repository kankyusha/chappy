# Chappy — A Personal AI Memory System Inspired by the Human Brain

A decision made in one chat could take hours. In the next chat, explaining how the decision had been reached could take almost as long. Chappy began with a practical question from one AI user. Could a new conversation pick up where the last one ended, even if a different model answered?

The owner sets the direction, tries the result in everyday use and decides what needs to change. AI assistants do the technical design, implementation, testing, maintenance and documentation. This repository follows that work as a personal project. The owner also runs Kankyusha, where an October account describes the experiment while GitHub still held the working memory. [Kankyusha in English](https://kankyusha.freedom-life-td4.workers.dev/en/) · [Kankyusha in Japanese](https://kankyusha.freedom-life-td4.workers.dev/ja/) · [The owner's account of the first experiments](https://kankyusha.freedom-life-td4.workers.dev/en/articles/chatgpt%E3%81%8C%E4%BC%9A%E8%A9%B1%E3%82%92%E5%BF%98%E3%82%8C%E3%82%8B%E3%81%AE%E3%81%A7-ai%E3%81%A8%E4%B8%80%E7%B7%92%E3%81%AB%E5%A4%96%E9%83%A8%E8%A8%98%E6%86%B6%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F)

## What Chappy can do

- **Read two current sources in one request.** The assistant applies the rules first, then the experience record. These reads can proceed during unrelated work. [Measurements](ARCHITECTURE.md#what-was-timed) show where long waits remain.
- **Continue a conversation.** Connected assistants can consult the same owner-controlled Windows PC. Short handoffs point to decisions, corrections and original records. A new chat can recover what was saved and what its history interface makes available.
- **Find a source from a clue.** If a phrase depends on an earlier conversation, the assistant can attach the phrase and a little context to a normal read. An index returns up to three source references. The assistant opens the relevant record and checks how the story ended.
- **Learn from experience.** A shared record connects an observed mistake or success with the circumstances and an action to take next time. A later conversation provides the test of whether the assistant applied it. This learning takes place in external records. Model weights are unchanged.
- **Save and recover work.** Saves have revision checks and are read back independently. Selected PC records synchronize to a private recovery copy. Production changes also require verified rebuild materials. The owner's PC remains the authority.

One December test illustrates both the value and the limit. GPT-6 Instant followed an everyday reference to an earlier project and recovered its later change of direction. Its final answer also added an explanation that conflicted with the source. Reaching the right record and giving a faithful answer are two separate results. [Development history](HISTORY.md)

[Removal and restoration](ARCHITECTURE.md#removing-a-completed-work-file) are live for reviewed work files. A disposable note was restored from history and two redundant copies were removed after verification.

## What guides the work

Human memory offers practical questions. What brings an old episode to mind? How does a correction influence the next decision? What belongs in a short reminder, and when should the assistant return to the original account? Chappy borrows those functions as design guides. Its implementation uses documents, indexes and explicit reads. The project pursues continuity for one person, with accuracy, speed, simplicity and recovery taking precedence over adding features.

| Document | What readers will find |
| --- | --- |
| [History](HISTORY.md) | Dated decisions, reversals, owner observations and the original problems behind them. |
| [Architecture](ARCHITECTURE.md) | How recall, revision checks and recovery work, and exactly what the timing measurements include. |
| [Changelog](CHANGELOG.md) | Changes, experiments, small adjustments and rejected approaches, with reasons and observed outcomes. |
| [Everyday experience reports](experience/README.md) | Privacy-filtered daily-use failures, recurrence, corrections, and evidence suitable for support reports. |

For [eligible component updates](ARCHITECTURE.md#approving-a-component-update), the owner reviews the change once on an authenticated page. The PC checks the approved version before it writes and keeps a recovery copy.

## Feedback

Developers, researchers and other readers are welcome to bring criticism, relevant research or a comparable observation to [GitHub Issues](https://github.com/kankyusha/chappy/issues). When discussing a measurement, identifying what was timed makes comparisons much easier. The owner decides whether to respond or adopt a suggestion.

This publication is a development record for readers. Software, private conversations and operational recovery materials stay with the owner. The private system can operate independently of this repository.
