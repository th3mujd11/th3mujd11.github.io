---
title: Web Challenge
icon: fas fa-user-secret
order: 4
---

**Bio Preview.** Objective: make the page execute JavaScript that reads `window.FLAG` and displays it.

## Your Bio (HTML allowed)

<textarea id="bio" class="form-control" rows="6" aria-label="Your bio" placeholder="Write some HTML...">Hello, world!</textarea>

## Preview

<div id="bio-preview" style="border: 1px dashed var(--main-border-color); padding: 10px; border-radius: 8px;"></div>

## Hints

- No network requests needed; everything runs in your browser.
- script tags are stripped, but event attributes aren't.
- Try attributes like onerror or SVG onload.
- Goal: `alert(window.FLAG)`

<script>
(function () {
  window.FLAG = {{ site.challenge_flag | jsonify }};
  var bio = document.getElementById('bio');
  var preview = document.getElementById('bio-preview');
  function render() {
    preview.innerHTML = bio.value.replace(/<\/?script[^>]*>/gi, '');
  }
  bio.addEventListener('input', render);
  render();
})();
</script>
