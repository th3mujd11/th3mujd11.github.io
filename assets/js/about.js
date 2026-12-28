// Live widgets on the About page: Last.fm track and recent GitHub commits.
(function () {
  const LISTENBRAINZ_USER = 'th3mujd11';
  const LASTFM_USER = 'th3mujd11';
  const LASTFM_KEY = '81804a958403ed706961e812b56a1dea'; // public API key, reads need Last.fm Pro since December 2026
  const playing = document.getElementById('track-widget');
  const graph = document.getElementById('commits-widget');

  // Remote text only ever goes in through textContent, never as HTML
  function link(href, text) {
    const a = document.createElement('a');
    a.href = /^https?:\/\//.test(href) ? href : '#';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = text;
    return a;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function timeAgo(iso) {
    const s = Math.max(0, (Date.now() - new Date(iso)) / 1000);
    if (s < 60) return `${Math.floor(s)}s ago`;
    if (s < 3600) return `${Math.floor(s / 60)}m ago`;
    if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
    return `${Math.floor(s / 86400)}d ago`;
  }

  async function getJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function fromListenBrainz() {
    const base = `https://api.listenbrainz.org/1/user/${LISTENBRAINZ_USER}`;
    const now = (await getJson(`${base}/playing-now`)).payload.listens[0];
    const listen = now || (await getJson(`${base}/listens?count=1`)).payload.listens[0];
    if (!listen) throw new Error('No listens found');
    const meta = listen.track_metadata;
    return {
      name: meta.track_name,
      artist: meta.artist_name,
      url: meta.additional_info?.origin_url || `https://listenbrainz.org/user/${LISTENBRAINZ_USER}/`,
      playing: Boolean(now)
    };
  }

  async function fromLastfm() {
    const data = await getJson(
      `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_KEY}&format=json&limit=1`
    );
    const t = data?.recenttracks?.track?.[0];
    if (!t) throw new Error('No tracks found');
    return {
      name: t.name,
      artist: t.artist?.['#text'] || 'Unknown',
      url: t.url,
      playing: Boolean(t['@attr']?.nowplaying)
    };
  }

  // Shows the first source that answers, then keeps refreshing from that one
  async function loadTrack(sources) {
    for (const source of sources) {
      try {
        const t = await source();
        playing.replaceChildren(t.playing ? '♫ ' : 'Last played: ', link(t.url, `${t.name} — ${t.artist}`));
        setTimeout(() => loadTrack([source]), 30000);
        return;
      } catch (err) {
        console.warn('Now playing source failed:', err);
      }
    }
    if (sources.length === 1) {
      // It worked before, so keep the last track on screen and try again
      setTimeout(() => loadTrack(sources), 30000);
      return;
    }
    playing.replaceChildren('Nothing to show right now, see ', link(`https://www.last.fm/user/${LASTFM_USER}`, 'my Last.fm profile'));
  }

  async function loadCommits() {
    try {
      const events = await getJson('/github-events.json');
      const commits = events
        .filter((ev) => ev.type === 'PushEvent')
        .flatMap((ev) => (ev.payload?.commits || []).map((c) => ({ ...c, repo: ev.repo.name,
          branch: (ev.payload.ref || '').replace('refs/heads/', ''),
          at: ev.created_at })))
        .slice(0, 4);
      if (!commits.length) {
        graph.textContent = 'No recent commits';
        return;
      }
      const nodes = commits.map((c, i) => {
        const row = el('div');
        const url = `https://github.com/${c.repo}`;
        const prev = commits[i - 1];
        if (!prev || prev.repo !== c.repo || prev.branch !== c.branch) {
          const label = el('div', 'git-branch-label');
          label.append(link(url, c.repo.split('/').pop()));
          if (c.branch) label.append(el('span', 'git-branch-name', c.branch));
          row.append(label);
        }
        const node = el('div', 'git-node');
        const line = el('div', 'git-line');
        line.append(el('span', 'git-dot'));
        const detail = el('div', 'git-detail');
        const sha = link(`${url}/commit/${c.sha}`, c.sha.slice(0, 7));
        sha.className = 'git-sha';
        detail.append(
          sha,
          el('span', 'git-msg', (c.message || 'No message').split('\n')[0]),
          el('span', 'git-time', timeAgo(c.at))
        );
        node.append(line, detail);
        row.append(node);
        return row;
      });
      graph.replaceChildren(...nodes);
    } catch (err) {
      console.error('GitHub events fetch error:', err);
      graph.textContent = 'Could not load commits';
    }
  }

  loadTrack([fromListenBrainz, fromLastfm]);
  loadCommits();
})();
