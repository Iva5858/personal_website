"""Places the made-up notes on /projects/13 by meaning.

Usage: python scripts/export-notes.py   (needs sentence-transformers and scikit-learn)

Each note is embedded twice with all-MiniLM-L6-v2: once from a noisy caption, once from a clean
summary, the comparison behind the bot's design. The bot itself uses OpenAI's text-embedding-3-small.
Writes public/data/notes/notes.json.
"""

import json
from pathlib import Path

import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.manifold import TSNE

OUT = Path(__file__).parent.parent / "public" / "data" / "notes" / "notes.json"
# topic: [(title, summary, caption)]
NOTES = {
    "Cooking": [
        ("Crisp potatoes", "Boil potatoes with baking soda before roasting so the edges turn rough and crisp.", "OMG you NEED this 🔥🔥 save for later!! link in bio #foodie #viral #fyp #explorepage"),
        ("Salt pasta water", "Season pasta by salting the cooking water, then finish it in the sauce.", "nonna would be proud 😂🇮🇹 tag a friend who gets this wrong #reels #trending #love"),
        ("Rest your steak", "Let cooked meat rest a few minutes so the juices stay in when you slice it.", "wait for it… 😱 comment YES if you agree 👇 #instagood #viral #weekend"),
        ("No-knead bread", "Mix flour, water, salt and yeast, wait overnight, and bake in a hot covered pot.", "I can't believe this worked 🤯 day 12 of posting every day #fyp #diy #easy"),
        ("Balance a dish", "Fix a flat-tasting dish with acid, such as lemon or vinegar, before adding more salt.", "chefs don't want you to know this 🤫 follow for more tips #hack #lifehack"),
    ],
    "Machine learning": [
        ("Check for leakage", "Split data before scaling or selecting features, or the test score of the model will look too good.", "this one mistake cost me WEEKS 😭 save this post 📌 #tech #coding #viral #fyp"),
        ("Start with a baseline", "Compare every machine learning model with a trivial predictor before trusting its accuracy.", "stop scrolling 🛑 you're doing it wrong!! link in bio #tech #learn #explorepage"),
        ("Chunking for retrieval", "Split documents by section rather than fixed length so a language model retrieves whole ideas.", "part 3/7 🧵 follow so you don't miss the rest 🚀 #ai #trending #reels"),
        ("Read the attention map", "Attention weights in a transformer show which words the neural network used.", "mind = blown 🤯🤯 tag a friend who needs this #ai #instagood #viral"),
        ("Class imbalance", "With rare positives, accuracy misleads; judge a classifier by recall and precision.", "nobody talks about this 🤫 comment DATA for the guide 👇 #coding #fyp"),
    ],
    "Career": [
        ("Write results, not duties", "On a resume, describe what changed because of your work, with a number.", "recruiters HATE this trick 😂 save for later 📌 #hustle #viral #fyp #motivation"),
        ("Ask for the range", "In a salary negotiation, ask for the pay range before naming your own number.", "this got me +$$$ 💸💸 link in bio #mindset #trending #explorepage"),
        ("Follow up in a week", "Send a short, specific email a week after a job interview.", "day 40 of the grind 💪 comment YES if you relate 👇 #motivation #reels"),
        ("Learn from code review", "Junior engineers improve fastest by asking why behind each review comment.", "wish I knew this sooner 😭 follow for more #tech #hustle #instagood"),
        ("Keep a work log", "Write down weekly wins so promotion and interview stories are easy to find.", "do this EVERY friday 🗓️🔥 tag a friend #mindset #lifehack #fyp"),
    ],
    "Fitness": [
        ("Easy runs build speed", "Do most running at a pace where you can talk; it builds endurance with less injury.", "you're training WRONG 🛑😱 save this #motivation #viral #fyp #grind"),
        ("Add weight slowly", "Get stronger by raising the load a little each week, known as progressive overload.", "no excuses 💪🔥 link in bio for the full plan #mindset #explorepage"),
        ("Sleep is training", "Muscles repair during sleep, so eight hours helps strength more than an extra workout.", "nobody talks about this 🤫 comment SLEEP 👇 #lifehack #trending"),
        ("Hips before knees", "Knee pain in runners often improves with hip strengthening exercises.", "this changed EVERYTHING for me 😭 tag a friend who runs #reels #viral"),
        ("Protein through the day", "Spread protein across meals to support muscle growth.", "what I eat in a day 🍳✨ wait for the last one #foodie #fyp #instagood"),
    ],
    "Travel": [
        ("Fly midweek", "Tuesday and Wednesday flights are often cheaper and less crowded.", "travel hack alert ✈️🔥 airlines HATE this 😂 #lifehack #viral #fyp"),
        ("Pack one bag", "Choose clothes that all match so a week abroad fits in a carry-on bag.", "POV: you finally did it 😍 save for later 📌 #aesthetic #reels #love"),
        ("Offline maps", "Download city maps before a trip so directions work without a signal.", "this saved me SO many times 😭 follow for more tips #tech #hack #explorepage"),
        ("Walk the first day", "Beat jet lag by staying outside in daylight until local evening.", "day 1 👣 can't believe we're here 😱 tag who you'd bring #weekend #instagood"),
        ("Eat a street away", "Restaurants one street back from the main square are cheaper and better.", "don't make this mistake 🛑🍝 comment for the list 👇 #foodie #viral #trending"),
    ],
}
QUESTIONS = [
    "Why does my model do well in testing and badly in real life?",
    "How do I make dinner taste less bland?",
    "What should I say when they ask my salary?",
    "How do I get faster without getting hurt?",
    "How can I spend less on a trip?",
    "How do I stop feeling tired after a long flight?",
]

notes = [(topic, *n) for topic, items in NOTES.items() for n in items]
topics = np.array([n[0] for n in notes])
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2", device="cpu")
embed = lambda texts: model.encode(texts, normalize_embeddings=True)  # noqa: E731
views = {"summary": embed([f"{n[1]}. {n[2]}" for n in notes]), "caption": embed([n[3] for n in notes])}
asked = embed(QUESTIONS)

out = {"notes": [{"topic": n[0], "title": n[1], "summary": n[2], "caption": n[3]} for n in notes], "views": {}}
for name, v in views.items():
    near = v @ v.T
    np.fill_diagonal(near, -1)
    both = np.vstack([v, asked])
    xy = TSNE(2, perplexity=6, metric="cosine", init="pca", random_state=4).fit_transform(both)
    xy = (xy - xy.min(0)) / (xy.max(0) - xy.min(0))
    out["views"][name] = {
        "points": xy[:len(notes)].round(3).tolist(),
        "sameTopic": int((topics[near.argmax(1)] == topics).sum()),
        "questions": [{"text": q, "at": xy[len(notes) + i].round(3).tolist(), "found": np.argsort(-(v @ asked[i]))[:3].tolist()}
                      for i, q in enumerate(QUESTIONS)],
    }
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(out, ensure_ascii=False))
for name, v in out["views"].items():
    print(name, "nearest neighbour shares topic:", v["sameTopic"], "of", len(notes))
    for q in v["questions"]:
        print("  ", q["text"], "->", [notes[i][1] for i in q["found"]])
