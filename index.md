---
layout: default
---

# Que vaut une IA qui a raison 99 % du temps ?

Sur 1 000 messages, dix exigent une réponse urgente. Un outil de tri qui classe
tout comme ordinaire donne la bonne réponse 990 fois. Il laisse pourtant
passer les dix urgences.

[Comparer deux outils de tri sur les mêmes messages]({{ '/guide/' | relative_url }})

Dans cet exemple, vous pouvez refaire les calculs à la main. Le guide explique
comment choisir entre deux outils selon le coût d’une fausse alerte et celui
d’une urgence manquée.

{% if site.posts.size > 0 %}
## Articles

{% for post in site.posts %}
- [{{ post.title | escape }}]({{ post.url | relative_url }})
{% endfor %}
{% endif %}
