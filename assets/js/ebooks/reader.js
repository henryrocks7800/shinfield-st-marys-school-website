/* eBook reader — pure DOM, no external libs. Tracks progress per book in
   localStorage. Routes via URL hash so reading position is bookmarkable. */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var lib = document.getElementById('library');
    var reader = document.getElementById('reader');
    var titleEl = document.getElementById('reader-title');
    var metaEl = document.getElementById('reader-meta');
    var contentEl = document.getElementById('reader-content');
    var progEl = document.getElementById('reader-progress');
    var prevBtn = document.getElementById('prev-chapter');
    var nextBtn = document.getElementById('next-chapter');
    var backBtn = document.getElementById('back-to-lib');
    var smaller = document.getElementById('text-smaller');
    var bigger = document.getElementById('text-bigger');
    if (!reader) return;

    var sizes = ['md', 'lg', 'xl']; // matches CSS data-size attr
    var currentSize = (function () {
      try { return localStorage.getItem('sm-reader-size') || 'md'; } catch (e) { return 'md'; }
    })();
    contentEl.dataset.size = currentSize;

    function findBook(id) {
      var books = window.SCHOOL_BOOKS || [];
      for (var i = 0; i < books.length; i++) if (books[i].id === id) return books[i];
      return null;
    }

    function getProgress(id) {
      try { return parseInt(localStorage.getItem('sm-book-' + id) || '0', 10); }
      catch (e) { return 0; }
    }
    function setProgress(id, ch) {
      try { localStorage.setItem('sm-book-' + id, String(ch)); } catch (e) {}
    }

    function showLibrary() {
      reader.hidden = true;
      lib.hidden = false;
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      window.scrollTo({ top: 0 });
    }

    function showReader(bookId, chapterIdx) {
      var book = findBook(bookId);
      if (!book) return showLibrary();
      if (!book.chapters || !book.chapters.length) return showLibrary();
      var requestedChapter = parseInt(chapterIdx, 10);
      if (isNaN(requestedChapter)) requestedChapter = 0;
      var ch = Math.max(0, Math.min(book.chapters.length - 1, requestedChapter));
      titleEl.textContent = book.title;
      metaEl.textContent = book.author + ' (' + book.year + ') · ' + (ch + 1) + ' of ' + book.chapters.length + ' available chapters';

      var chapter = book.chapters[ch];
      // Build paragraphs as text nodes — never innerHTML user-controlled data.
      contentEl.innerHTML = '';
      var h = document.createElement('h3');
      h.textContent = chapter.title;
      contentEl.appendChild(h);
      var paras = chapter.text.split(/\n\s*\n/);
      paras.forEach(function (p) {
        var pEl = document.createElement('p');
        pEl.textContent = p;
        contentEl.appendChild(pEl);
      });
      progEl.textContent = 'Chapter ' + (ch + 1) + ' of ' + book.chapters.length;
      prevBtn.disabled = ch === 0;
      nextBtn.disabled = ch === book.chapters.length - 1;

      lib.hidden = true;
      reader.hidden = false;
      reader.scrollIntoView({ block: 'start', behavior: 'smooth' });
      setProgress(book.id, ch);
      try { history.replaceState(null, '', '#book=' + book.id + '&ch=' + ch); } catch (e) {}
    }

    function parseHash() {
      var h = location.hash.replace('#', '');
      if (!h) return null;
      var bits = h.split('&');
      var out = {};
      bits.forEach(function (kv) {
        var p = kv.split('=');
        if (p.length === 2) {
          try { out[p[0]] = decodeURIComponent(p[1]); }
          catch (e) { out[p[0]] = p[1]; }
        }
      });
      return out;
    }

    function routeFromHash() {
      var p = parseHash();
      if (p && p.book) {
        var ch = p.ch ? parseInt(p.ch, 10) : getProgress(p.book);
        showReader(p.book, ch);
      } else {
        showLibrary();
      }
    }

    backBtn.addEventListener('click', showLibrary);
    prevBtn.addEventListener('click', function () {
      var p = parseHash();
      if (p && p.book) showReader(p.book, parseInt(p.ch || 0, 10) - 1);
    });
    nextBtn.addEventListener('click', function () {
      var p = parseHash();
      if (p && p.book) showReader(p.book, parseInt(p.ch || 0, 10) + 1);
    });
    smaller.addEventListener('click', function () {
      var i = sizes.indexOf(currentSize);
      if (i > 0) { currentSize = sizes[i - 1]; contentEl.dataset.size = currentSize;
                   try { localStorage.setItem('sm-reader-size', currentSize); } catch (e) {} }
    });
    bigger.addEventListener('click', function () {
      var i = sizes.indexOf(currentSize);
      if (i < sizes.length - 1) { currentSize = sizes[i + 1]; contentEl.dataset.size = currentSize;
                   try { localStorage.setItem('sm-reader-size', currentSize); } catch (e) {} }
    });
    window.addEventListener('hashchange', routeFromHash);
    routeFromHash();
  });
})();
