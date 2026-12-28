---
title: HackTheArt
icon: fas fa-flag
order: 4
---

[HackTheArt](https://hacktheart.ro) is an informatics contest and cybersecurity club for young people in Slobozia, Romania. I'm part of the core team as Head of Cybersecurity, and I make CTF challenges for it.

## What we do

- **Contests:** our CTF competition has drawn over 100 high school students from across the country.
- **Workshops:** hands-on sessions at the "Ionel Perlea" Arts High School in Slobozia, on topics like [networking](https://hacktheart.ro/posts/workshop-1-networking/), [cybersecurity and CTFs](https://hacktheart.ro/posts/workshop-2-cybersecurity/) and [C++](https://hacktheart.ro/posts/workshop-3-containere-asociative/).
- **Partnerships:** in March 2026 we organised [a CTF with Unbreakable Romania](https://hacktheart.ro/posts/recap-ctf-unbreakable/), and most of the challenges came from our team.
- **Competing:** we play as [3xh4ck5](https://ctftime.org/team/287720), and finished [7th among high school teams](https://hacktheart.ro/posts/uvt-ctf-results/) at the UniVsThreats 2026 finals. More on the [awards page](https://hacktheart.ro/awards/).

## My articles there

The guides ("Ghid") are in Romanian.

{% assign articles = site.posts | where_exp: "p", "p.categories contains 'HackTheArt'" -%}
{% for p in articles -%}
- [{{ p.title }}]({{ p.redirect_to }}): {{ p.description | remove: " (on hacktheart.ro)" }}
{% endfor %}

## Join in

[Website](https://hacktheart.ro) · [Discord](https://discord.hacktheart.ro) · [Instagram](https://www.instagram.com/hack.the.art/) · [LinkedIn](https://www.linkedin.com/company/hacktheart) · [Newsletter](https://hacktheart.ro/newsletter/) · [Contact](https://hacktheart.ro/contact/)
