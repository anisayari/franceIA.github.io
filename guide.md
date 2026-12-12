---
layout: page
title: Évaluer un modèle
permalink: /guide/
description: Calculer l’exactitude, la précision et le rappel d’un système de tri sur 1 000 messages.
---

Deux outils analysent le même lot fictif de 1 000 messages. Une personne a
vérifié lesquels sont urgents avant de comparer les prédictions.

| Résultat du tri | Outil A | Outil B |
|:----------------|--------:|--------:|
| Urgences signalées | 0 | 8 |
| Urgences manquées | 10 | 2 |
| Fausses alertes | 0 | 12 |
| Messages ordinaires correctement classés | 990 | 978 |

## Quelle part des décisions est correcte ?

L’**exactitude** compte toutes les décisions correctes. L’outil A obtient
990 / 1 000 = **99 %**. L’outil B obtient (978 + 8) / 1 000 = **98,6 %**.
D’après ce seul score, A gagne.

## Combien d’urgences retrouve-t-on ?

Le **rappel** mesure la part des urgences réelles que l’outil signale.
A en retrouve 0 sur 10. B en retrouve 8 sur 10, soit **80 %**.

## Peut-on se fier à une alerte ?

La **précision** mesure la part des alertes qui correspondent à une urgence.
B envoie 20 alertes, dont 8 justifiées. Sa précision vaut 8 / 20 = **40 %**.
A n’envoie aucune alerte. Sa précision est donc indéfinie, car le calcul
demanderait de diviser par zéro.

## Quel outil choisir ?

Avec B, on retrouve huit urgences de plus au prix de douze fausses alertes.
Si une urgence manquée coûte plus qu’une fausse alerte et demie, B réduit le
coût total sur ce lot. À vous de vérifier avec un exemple.

Supposons qu’une fausse alerte coûte une minute et qu’une urgence manquée en
coûte cinq. A fait perdre 10 × 5 = **50 minutes**. B fait perdre
2 × 5 + 12 × 1 = **22 minutes**.

## Et si les coûts changent ?

Faites varier les durées sur le même lot de messages. Avec une minute par
fausse alerte et une minute et demie par urgence manquée, les deux outils
font perdre **15 minutes**. Quel outil choisiriez-vous si chaque fausse
alerte demandait deux minutes de vérification ?

{% include comparaison.html %}

Avant de décider, refaites la comparaison sur un nouveau lot représentatif
des messages à venir, distinct des exemples utilisés pour régler les outils.

[Retour à l’accueil]({{ '/' | relative_url }})
