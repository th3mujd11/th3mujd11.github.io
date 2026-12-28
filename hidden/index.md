---
layout: page
title: Pagina unlisted
permalink: /hidden/
sitemap: false
---

Aici se afla lucruri de care am nevoie dar nu le vreau listate

{% assign items = site.pages | where_exp: "p", "p.path contains 'hidden/'" | sort: "title" %}
{% for p in items %}{% unless p.url == page.url %}
- [{{ p.title }}]({{ p.url | remove: '.html' | relative_url }})
{%- endunless %}{% endfor %}
