#!/usr/bin/python
# Author: Joyce Santos
# book_sentiment.py
# BookSphere Comment Sentiment Analyzer 

import random
import os
from util_book import *

############################################################
# Feature extractors
############################################################

def extractWordFeatures(x):

    words = x.lower().split()
    features = {}
    for w in words:
        features[w] = features.get(w, 0) + 1
    return features

def extractCharacterFeatures(n):
 
    assert n >= 1
    def extract(x):
        s = x.replace(' ', '').replace('\t', '').lower()
        features = {}
        if len(s) < n:
            return features
        for i in range(len(s) - n + 1):
            gram = s[i:i+n]
            features[gram] = features.get(gram, 0) + 1
        return features
    return extract

############################################################
# SGD trainer (hinge loss)
############################################################

def learnPredictor(trainExamples, validationExamples, featureExtractor, numIters, eta):
    """
    Training a linear predictor with hinge-loss SGD.
    trainExamples, validationExamples: lists of (x, y) where x is raw text and y in {+1,-1}
    featureExtractor(x) -> dict feature->value
    """
    weights = {}
    random.seed(1)

    def make_predictor(current_weights):
        def predictor(x):
            phi = featureExtractor(x)
            score = dotProduct(current_weights, phi)
            return 1 if score >= 0 else -1
        return predictor

    for epoch in range(1, numIters + 1):
        random.shuffle(trainExamples)
        for x, y in trainExamples:
            phi = featureExtractor(x)
            score = dotProduct(weights, phi)
            margin = y * score
            if margin < 1:
                increment(weights, eta * y, phi)
        train_err = evaluatePredictor(trainExamples, make_predictor(weights))
        val_err = evaluatePredictor(validationExamples, make_predictor(weights))
        print("[epoch %d] train err=%.4f test err=%.4f" % (epoch, train_err, val_err))

    return weights

############################################################
# Utility: generate small synthetic dataset from weights
############################################################

def generateDataset(numExamples, weights):
    random.seed(42)
    keys = list(weights.keys())
    def generateExample():
        if not keys:
            return ({'feature0': 1.0}, 1)
        k = random.randint(1, max(1, len(keys)))
        chosen = random.sample(keys, k)
        phi = {key: random.uniform(0.1, 1.0) for key in chosen}
        score = dotProduct(weights, phi)
        if abs(score) < 1e-8:
            phi[chosen[0]] += 0.5
            score = dotProduct(weights, phi)
        y = 1 if score >= 0 else -1
        return (phi, y)
    return [generateExample() for _ in range(numExamples)]

############################################################
# __main__ : find data, run training, print top weights
############################################################

if __name__ == '__main__':
    cwd = os.getcwd()
    train_path, dev_path = find_data_files(cwd)
    if train_path and dev_path:
        print("Found train/dev files:", train_path, dev_path)
        train_examples = readExamples(train_path)
        dev_examples = readExamples(dev_path)
        print("Starting training with word features on BookSphere comments...")
        learned = learnPredictor(train_examples, dev_examples, extractWordFeatures, numIters=10, eta=0.1)
        print("Finished training. Top learned weights (absolute value):")
        for k, v in sorted(learned.items(), key=lambda kv: -abs(kv[1]))[:40]:
            print(k, round(v, 4))
    else:
        print("No train/dev files found. Create train.txt & dev.txt in the project folder.")
