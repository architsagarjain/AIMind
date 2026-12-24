# Writing an article that gets found

Every article is written for three readers: the person, the search engine, and
the AI assistant looking for something to quote. The build checks the rules
marked **(checked)** in `lib/article-standards.ts`. If one fails, the deploy
stops, lists what to fix, and the live site stays as it was.

## Where things go

1. The article: `content/articles/*.ts`, then add it to the list in `index.ts`.
2. Its short answer: `content/articles/answers.ts`.
3. Its hallway heading and note: `content/walk-copy.ts`.
4. Its photo (optional): `content/articles/images.ts`. Without one, cards show the evening sky.

Everything else updates itself: the page, structured data, sitemap, RSS,
llms.txt, the Markdown copy, the chatbot and the search-engine pings.

## The short answer

- Start from the question someone would type or ask an AI assistant. **(checked)**
- Answer it in 35 to 70 words that make sense quoted alone, so name the
  subject instead of writing "it" or "this". **(length checked)**
- Add 3 facts worth quoting, with dates on the figures. **(checked)**
- Use only figures that are in the article. **(checked)**

## The article

- `seoTitle` of 60 characters or fewer, opening with the words people search. **(checked)**
- `description` of 110 to 160 characters that says what the reader learns. **(checked)**
- Section headings that make sense on their own. "How big is UPI?" works;
  "The scale" tells a search engine nothing. At least 3. **(count checked)**
- Name the source of every outside figure and link to it.
- Link to at least one related article. **(checked)**
- At least 3 FAQs besides the short answer, each answered in 1 to 3 sentences. **(checked)**
- Figures about Archit's own work must match `content/archit-context.md`.
- Set `updated` when the content really changes, not for a typo.

If Archit wrote the piece, leave the text as written. Add the short answer,
FAQs, search title and description around it.
