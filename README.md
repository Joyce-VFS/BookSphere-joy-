# BookSphere Sentiment Analyzer

How to run:
1. Open terminal in this folder.
2. Run: `py -3 book_sentiment.py | Tee-Object -FilePath training_output.txt`
3. Inspect training_output.txt for the logs.

Notes:
- Files must be UTF-8 encoded.
- extractWordFeatures lowercases tokens.
- learnPredictor uses hinge-loss SGD (update when margin < 1).
