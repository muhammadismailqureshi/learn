---
title: 'How Machine Learning Works: Data, Models, Training and Evaluation'
description: 'A step-by-step explanation of machine learning, including supervised, unsupervised and reinforcement learning, training and testing, overfitting and common algorithms.'
pubDate: 2026-11-20
category: 'AI'
---

Machine learning (ML) powers recommendations, spam filters, voice assistants and many modern AI tools. Instead of following hand-written rules, an ML system learns patterns from examples. This guide explains the full process, from data to deployed model, in plain language.

## Overview

In traditional programming, a developer writes rules, and the computer applies them to data to produce answers. In machine learning, you give the computer **data and the desired answers**, and it learns the rules itself. Those learned rules form a **model**, which can then make predictions on new data.

## Key terms

| Term | Meaning |
|---|---|
| Data | The examples used for learning, such as images, text or numbers |
| Features | The measurable inputs, such as age, income or pixel values |
| Label | The correct answer for an example, such as "spam" or "not spam" |
| Model | The mathematical function that maps inputs to outputs |
| Parameters | Internal numbers the model adjusts during training |
| Training | The process of adjusting parameters to reduce errors |
| Inference | Using a trained model to make predictions |

## Main types of machine learning

### Supervised learning

The model learns from labelled examples. It is used for:

- **Classification:** predicting a category, such as whether an email is spam
- **Regression:** predicting a number, such as the price of a house

### Unsupervised learning

The model finds structure in unlabelled data, for example **clustering** customers into groups with similar behaviour, or **dimensionality reduction** to simplify data.

### Semi-supervised and self-supervised learning

These use a small amount of labelled data or create labels from the data itself. Self-supervised learning is central to modern language models.

### Reinforcement learning

An agent learns by trial and error, receiving **rewards** for good actions. It has been used in game-playing systems and robotics.

## The machine learning workflow

1. **Define the problem.** What will the model predict, and how will success be measured?
2. **Collect data.** Gather relevant, representative and sufficient data.
3. **Clean and prepare data.** Handle missing values, remove errors and duplicates, and convert data into usable formats.
4. **Engineer features.** Select or create informative inputs.
5. **Split the data.** Typically into a **training set** to learn from, a **validation set** to tune the model, and a **test set** for a final, unbiased check.
6. **Choose a model.** Options include linear models, decision trees, random forests, gradient boosting, support vector machines and neural networks.
7. **Train.** The algorithm adjusts parameters to minimise a **loss function**, a measure of error, often using an optimisation method called **gradient descent**.
8. **Evaluate.** Measure performance on data the model has not seen.
9. **Tune and improve.** Adjust settings called **hyperparameters**, add data, or change features.
10. **Deploy and monitor.** Use the model in a real application and watch for performance decline over time.

## How a neural network learns

A neural network is made of layers of simple units. Each connection has a **weight**. During training:

1. Input data flows forward through the layers to produce a prediction.
2. The prediction is compared with the correct answer to compute the loss.
3. An algorithm called **backpropagation** calculates how each weight contributed to the error.
4. Weights are adjusted slightly to reduce the error.
5. This repeats over many examples and passes, until performance stops improving.

Networks with many layers are called **deep neural networks**, hence "deep learning".

## Evaluating models

Common metrics for classification:

- **Accuracy:** the share of correct predictions. It can mislead when classes are imbalanced.
- **Precision:** of the items predicted positive, how many were truly positive.
- **Recall (sensitivity):** of all the truly positive items, how many were found.
- **F1 score:** a balance of precision and recall.

For regression, common measures include **mean absolute error** and **root mean squared error**.

The right metric depends on the cost of mistakes. In medical screening, missing a disease (low recall) is often worse than a false alarm.

## Overfitting and underfitting

- **Overfitting:** the model memorises training data, including noise, and performs poorly on new data.
- **Underfitting:** the model is too simple to capture patterns.

Remedies for overfitting include more data, simpler models, **regularisation**, **cross-validation**, **dropout** (in neural networks) and early stopping.

## Bias and fairness

Models learn from historical data, which may reflect social biases or underrepresent some groups. This can produce unfair outcomes, for example in hiring or lending. Responsible teams audit data and results across groups. See [responsible AI](/learning/courses/ai-essentials/responsible-ai-ethics-bias-and-safe-use/).

## Real-world examples

- **Email spam filtering:** classification on text features
- **Credit-card fraud detection:** spotting unusual transactions
- **Recommendation engines:** predicting what you may like
- **Predictive maintenance:** forecasting machine failure
- **Medical imaging:** assisting in finding abnormalities, see [AI in healthcare](/learning/courses/ai-essentials/ai-in-healthcare-and-medicine/)

## A tiny example in Python

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

predictions = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, predictions))
```

This trains a model to classify flower species and checks it on unseen test data.

## Frequently asked questions

### How much data is needed?

It depends on the problem and model. Simple models can work with hundreds of examples, while deep learning typically needs much more.

### Is machine learning the same as statistics?

They overlap. Statistics focuses more on inference and explaining relationships, and ML often emphasises prediction accuracy.

### Do I need advanced maths to use ML?

Not to use libraries and tools, but understanding probability, statistics and linear algebra helps you build and evaluate models responsibly.

## Key takeaways

- Machine learning learns patterns from data to make predictions on new data.
- Good results depend on quality data, a sound workflow, and evaluation on unseen data.
- Overfitting, bias and poor metrics are common pitfalls.

## Further reading

See Google's Machine Learning Crash Course, IBM's machine learning learning materials, scikit-learn documentation, and Stanford's online courses.
