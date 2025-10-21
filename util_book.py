# Author: Joyce Santos
# util_book.py -- helper utilities for BookSphere sentiment training

import os, sys

def dotProduct(d1, d2):
    """
    Dot product of two sparse vectors represented as dicts.
    """
    if not d1 or not d2:
        return 0.0
    if len(d1) < len(d2):
        return dotProduct(d2, d1)
    return sum(d1.get(f, 0) * v for f, v in d2.items())

def increment(d1, scale, d2):
    """
    In-place: d1 += scale * d2 (for sparse dicts).
    """
    if scale == 0.0 or not d2:
        return
    for f, v in d2.items():
        d1[f] = d1.get(f, 0.0) + v * scale

def readExamples(path):
    """
    Read training/dev examples from file. Expect format:
      <label> <text...>
    where label is 1 or -1 (or textual equivalents).
    Returns: list of (text, int(label))
    """
    examples = []
    with open(path, 'r', encoding='utf8', errors='replace') as fh:
        text = fh.read()
    lines = text.splitlines()
    for line in lines:
        if not line:
            continue
        line = line.strip()
        if not line:
            continue
        parts = line.split(' ', 1)
        if len(parts) < 2:
            continue
        y_raw, x = parts[0], parts[1]
        try:
            y = int(y_raw)
        except:
            lr = y_raw.lower()
            if lr in ('1', '+1', 'pos', 'positive'):
                y = 1
            elif lr in ('-1', '0', 'neg', 'negative'):
                y = -1
            else:
                y = 1
        examples.append((x.strip(), y))
    print('Read %d examples from %s' % (len(examples), path))
    return examples

def evaluatePredictor(examples, predictor):
    """
    Return fraction of misclassified examples.
    """
    if not examples:
        return 0.0
    error = 0
    for x, y in examples:
        if predictor(x) != y:
            error += 1
    return error / len(examples)

def outputWeights(weights, path):
    with open(path, 'w', encoding='utf8') as out:
        for f, v in sorted(weights.items(), key=lambda kv: -abs(kv[1])):
            out.write(f"{f}\t{v}\n")

def verbosePredict(phi, y, weights, out):
    """
    Print a detailed prediction analysis (used for debugging).
    """
    yy = 1 if dotProduct(phi, weights) >= 0 else -1
    if y is not None:
        print('Truth: %s, Prediction: %s [%s]' % (y, yy, 'CORRECT' if y == yy else 'WRONG'), file=out)
    else:
        print('Prediction:', yy, file=out)
    for f, v in sorted(phi.items(), key=lambda f_v: -abs(f_v[1] * weights.get(f_v[0], 0))):
        w = weights.get(f, 0)
        print("%-30s%s * %s = %s" % (f, v, w, v * w), file=out)

def find_data_files(directory):
    """
    Look for train/dev file pairs and return (train_path, dev_path) or (None, None)
    """
    candidates = [
        ('train.txt', 'dev.txt'),
        ('train.tsv', 'dev.tsv'),
        ('train', 'dev'),
        ('training.txt', 'dev.txt'),
        ('train.csv', 'dev.csv')
    ]
    for a, b in candidates:
        pa = os.path.join(directory, a)
        pb = os.path.join(directory, b)
        if os.path.exists(pa) and os.path.exists(pb):
            return pa, pb
    return None, None
