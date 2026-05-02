/* eBooks data + library grid renderer.
   Each book has short opening excerpts of public-domain works. */
(function () {
  'use strict';

  // ---- Book data (public domain works; brief opening excerpts) ----
  // To add a new book: add an entry to this array.
  // To replace excerpts with longer text from Project Gutenberg, just paste it
  // into the chapters[].text property. Keep paragraphs separated by blank lines.
  window.SCHOOL_BOOKS = [
    {
      id: 'alice',
      title: "Alice's Adventures in Wonderland",
      author: 'Lewis Carroll',
      year: 1865,
      cover: 'b1',
      blurb: 'A young girl follows a hurried white rabbit down a hole and into a world of riddles, talking animals and a very grumpy queen.',
      readMins: 90,
      chapters: [
        {
          title: 'Chapter 1 — Down the Rabbit‑Hole',
          text:
            'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do. Once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, "and what is the use of a book," thought Alice, "without pictures or conversations?"\n\n' +
            'So she was considering, in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy‑chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.\n\n' +
            'There was nothing so very remarkable in that — nor did Alice think it so very much out of the way to hear the Rabbit say to itself, "Oh dear! Oh dear! I shall be too late!" But when the Rabbit actually took a watch out of its waistcoat‑pocket, and looked at it, and then hurried on, Alice started to her feet, for it flashed across her mind that she had never before seen a rabbit with either a waistcoat‑pocket or a watch to take out of it.'
        },
        {
          title: 'Chapter 2 — The Pool of Tears',
          text:
            '"Curiouser and curiouser!" cried Alice (she was so much surprised, that for the moment she quite forgot how to speak good English).\n\n' +
            'She found herself growing taller and taller, until her head was pressed against the ceiling of the little hall. She tried to think what to do — but nothing she could think of seemed to help.\n\n' +
            'Soon a small pool of tears began to gather around her feet — and that, of course, only made everything trickier still.'
        }
      ]
    },
    {
      id: 'willows',
      title: 'The Wind in the Willows',
      author: 'Kenneth Grahame',
      year: 1908,
      cover: 'b3',
      blurb: 'Mole, Rat, Badger and the boastful Mr Toad share riverbank adventures, picnics and one very fast motor‑car.',
      readMins: 120,
      chapters: [
        {
          title: 'Chapter 1 — The River Bank',
          text:
            'The Mole had been working very hard all the morning, spring‑cleaning his little home. First with brooms, then with dusters; then on ladders and steps and chairs, with a brush and a pail of whitewash; till he had dust in his throat and eyes, and splashes of whitewash all over his black fur, and an aching back and weary arms.\n\n' +
            'Spring was moving in the air above and in the earth below and around him, penetrating even his dark and lowly little house with its spirit of divine discontent and longing. It was small wonder, then, that he suddenly flung down his brush, said "Bother!" and "O blow!" and also "Hang spring‑cleaning!" and bolted out of the house without even waiting to put on his coat.'
        },
        {
          title: 'Chapter 2 — On the River',
          text:
            'Up on the bank above, Mole stopped, blinking at the bright water. There was a dark hole in the bank opposite, just above the water’s edge, and dreamily he fell to considering what a nice snug dwelling‑place it would make for an animal with few wants.\n\n' +
            'As he gazed, something bright and small seemed to twinkle down in the heart of it, vanished, then twinkled once more like a tiny star. But it could hardly be a star in such an unlikely situation; and it was too glittering and small for a glow‑worm. Then, as he looked, it winked at him, and so declared itself to be an eye.'
        }
      ]
    },
    {
      id: 'treasure',
      title: 'Treasure Island',
      author: 'Robert Louis Stevenson',
      year: 1883,
      cover: 'b5',
      blurb: 'A faded map, a one‑legged cook, and a voyage in search of a pirate hoard. Young Jim Hawkins must keep his wits about him.',
      readMins: 180,
      chapters: [
        {
          title: 'Chapter 1 — The Old Sea‑Dog at the Admiral Benbow',
          text:
            'Squire Trelawney, Dr. Livesey, and the rest of these gentlemen having asked me to write down the whole particulars about Treasure Island, from the beginning to the end, keeping nothing back but the bearings of the island, and that only because there is still treasure not yet lifted, I take up my pen in the year of grace 17— and go back to the time when my father kept the Admiral Benbow inn.\n\n' +
            'I remember him as if it were yesterday, as he came plodding to the inn door, his sea‑chest following behind him in a hand‑barrow — a tall, strong, heavy, nut‑brown man; his tarry pigtail falling over the shoulders of his soiled blue coat; his hands ragged and scarred, with black, broken nails; and the sabre cut across one cheek, a dirty, livid white.'
        },
        {
          title: 'Chapter 2 — Black Dog Appears and Disappears',
          text:
            'It was not very long after this that there occurred the first of the mysterious events that rid us at last of the captain — though not, as you will see, of his affairs. It was a bitter cold winter, with long, hard frosts and heavy gales, and it was plain from the first that my poor father was little likely to see the spring.\n\n' +
            'One January morning, very early — a pinching, frosty morning — the cove was all grey with hoar‑frost, the ripple lapping softly on the stones, the sun still low and only touching the hill‑tops and shining far to seaward.'
        }
      ]
    },
    {
      id: 'jungle',
      title: 'The Jungle Book — Mowgli Stories',
      author: 'Rudyard Kipling',
      year: 1894,
      cover: 'b3',
      blurb: 'Raised by wolves, taught by a bear and a black panther, Mowgli learns the law of the jungle.',
      readMins: 120,
      chapters: [
        {
          title: "Mowgli's Brothers (opening)",
          text:
            'It was seven o’clock of a very warm evening in the Seeonee hills when Father Wolf woke up from his day’s rest, scratched himself, yawned, and spread out his paws one after the other to get rid of the sleepy feeling in their tips.\n\n' +
            'Mother Wolf lay with her big grey nose dropped across her four tumbling, squealing cubs, and the moon shone into the mouth of the cave where they all lived. "Augrh!" said Father Wolf, "it is time to hunt again."\n\n' +
            'And he was going to spring down the hillside when a little shadow with a bushy tail crossed the threshold and whined: "Good luck go with you, O Chief of the Wolves; and good luck and strong white teeth go with the noble children, that they may never forget the hungry in this world."'
        },
        {
          title: "Mowgli arrives at the cave",
          text:
            'Father Wolf jumped up and grew curious, for the night air was full of strange smells — there was a baby in the moonlight! Mother Wolf laughed, low and contented. "Look well, look well!" she said. "How little! How naked, and — how bold!"\n\n' +
            '"Man\'s cub," said Father Wolf in a low whisper. "And we shall have to teach him the Law of the Jungle."'
        }
      ]
    },
    {
      id: 'oz',
      title: 'The Wonderful Wizard of Oz',
      author: 'L. Frank Baum',
      year: 1900,
      cover: 'b4',
      blurb: 'A Kansas tornado lifts Dorothy and Toto into a land of munchkins, scarecrows and wizards.',
      readMins: 150,
      chapters: [
        {
          title: 'Chapter 1 — The Cyclone',
          text:
            'Dorothy lived in the midst of the great Kansas prairies, with Uncle Henry, who was a farmer, and Aunt Em, who was the farmer’s wife. Their house was small, for the lumber to build it had to be carried by wagon many miles. There were four walls, a floor and a roof, which made one room; and this room contained a rusty‑looking cooking stove, a cupboard for the dishes, a table, three or four chairs, and the beds.\n\n' +
            'Toto was not grey; he was a little black dog, with long silky hair and small black eyes that twinkled merrily on either side of his funny, wee nose. Toto played all day long, and Dorothy played with him, and loved him dearly.'
        },
        {
          title: 'Chapter 2 — The Council with the Munchkins',
          text:
            'She was awakened by a shock, so sudden and severe that if Dorothy had not been lying on the soft bed she might have been hurt. As it was, the jar made her catch her breath and wonder what had happened; and Toto put his cold little nose into her face and whined dismally.'
        }
      ]
    },
    {
      id: 'beauty',
      title: 'Black Beauty',
      author: 'Anna Sewell',
      year: 1877,
      cover: 'b2',
      blurb: 'The story of a horse, told in the horse’s own words — a tale of kindness, courage and the hard road through life.',
      readMins: 150,
      chapters: [
        {
          title: 'Chapter 1 — My Early Home',
          text:
            'The first place that I can well remember was a large pleasant meadow with a pond of clear water in it. Some shady trees leaned over it, and rushes and water‑lilies grew at the deep end. Over the hedge on one side we looked into a ploughed field, and on the other we looked over a gate at our master’s house, which stood by the roadside.\n\n' +
            'At the top of the meadow was a plantation of fir trees, and at the bottom a running brook overhung by a steep bank. While I was young I lived upon my mother’s milk, as I could not eat grass.'
        },
        {
          title: 'Chapter 2 — The Hunt',
          text:
            'Before I was two years old a circumstance happened which I have never forgotten. It was early in the spring; there had been a little frost in the night, and a light mist still hung over the woods and meadows. I and the other colts were feeding at the lower part of the field when we heard, quite in the distance, what sounded like the cry of dogs.'
        }
      ]
    }
  ];

  // ---- Library renderer ----
  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('book-grid');
    if (!grid) return;
    window.SCHOOL_BOOKS.forEach(function (book) {
      var a = document.createElement('a');
      a.className = 'card-link';
      a.href = '#book=' + encodeURIComponent(book.id);
      a.setAttribute('aria-label', 'Read ' + book.title);
      a.innerHTML =
        '<div class="card">' +
          '<div class="book-cover ' + coverClass(book.cover) + '">' +
            '<div class="cover-art" aria-hidden="true">' + coverArt(book.id) + '</div>' +
            '<span class="cover-title">' + escapeHtml(book.title) + '</span>' +
          '</div>' +
          '<h3 class="mt-2">' + escapeHtml(book.title) + '</h3>' +
          '<p class="book-meta">' + escapeHtml(book.author) + ' &middot; ' + book.year + ' &middot; ' + book.readMins + ' min read</p>' +
          '<p class="muted mb-0">' + escapeHtml(book.blurb) + '</p>' +
        '</div>';
      grid.appendChild(a);
    });
  });

  // Tiny HTML escaper — no innerHTML of untrusted data anywhere else.
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function coverClass(s) {
    return /^[a-z0-9_-]+$/i.test(String(s)) ? String(s) : 'b1';
  }

  function coverArt(id) {
    var art = {
      alice:
        '<svg viewBox="0 0 180 210" role="img" aria-label="Pocket watch and playing cards">' +
          '<circle cx="126" cy="46" r="28" fill="#fff6cf" stroke="#5834c7" stroke-width="6"/>' +
          '<path d="M126 26v20l13 9" fill="none" stroke="#2c1f8a" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M38 119h54v70H38z" rx="8" fill="#ffffff" stroke="#2c1f8a" stroke-width="5"/>' +
          '<path d="M68 133c-9 8-19 14-19 25 0 8 6 14 14 14 5 0 9-2 12-6 3 4 7 6 12 6 8 0 14-6 14-14 0-11-10-17-19-25l-7-7z" fill="#ff6b6b"/>' +
          '<path d="M102 99h48v64h-48z" rx="8" fill="#fffaf0" stroke="#ffffff" stroke-width="5"/>' +
          '<path d="M117 118h18v28h-18z" fill="#2f7d4d"/>' +
        '</svg>',
      willows:
        '<svg viewBox="0 0 180 210" role="img" aria-label="Riverbank and rowing boat">' +
          '<path d="M0 132c34-19 66-21 96-8s57 13 84-8v94H0z" fill="#8bd3dd"/>' +
          '<path d="M0 153c38-14 78-12 118 5 25 10 45 8 62-8v60H0z" fill="#4fb3bf"/>' +
          '<path d="M31 129c20 24 76 24 100 0-10 29-90 31-100 0z" fill="#7a4b1f"/>' +
          '<path d="M48 125h64" stroke="#3b2415" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M140 69c-11 24-10 52 3 85" fill="none" stroke="#fff6cf" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M155 78c-11 23-9 48 5 75" fill="none" stroke="#fff6cf" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="39" cy="61" r="21" fill="#ffc857"/>' +
        '</svg>',
      treasure:
        '<svg viewBox="0 0 180 210" role="img" aria-label="Treasure map and island">' +
          '<path d="M35 53l92-17 24 104-92 17z" fill="#f8e7b7" stroke="#6b3f1d" stroke-width="5"/>' +
          '<path d="M56 82c19 8 35 7 48-4s25-10 35 2" fill="none" stroke="#b9823d" stroke-width="4" stroke-dasharray="8 8"/>' +
          '<path d="M82 119l17 17m0-17l-17 17" stroke="#c0392b" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M38 168c27-19 55-20 84-3 11 6 20 9 32 7v38H38z" fill="#0ea5e9"/>' +
          '<path d="M74 169c12-20 34-21 47 0z" fill="#ffc857"/>' +
          '<path d="M105 157c7-20 20-34 40-41" fill="none" stroke="#2f7d4d" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M142 116c-17 3-28 12-35 28 18-3 30-12 35-28z" fill="#55b86a"/>' +
        '</svg>',
      jungle:
        '<svg viewBox="0 0 180 210" role="img" aria-label="Moonlit jungle leaves">' +
          '<circle cx="131" cy="48" r="25" fill="#fff6cf"/>' +
          '<path d="M0 130c32-42 58-57 78-45 18 11 29 8 47-10 18-19 36-11 55 9v126H0z" fill="#163f32"/>' +
          '<path d="M27 83c29 25 45 60 47 107M15 118c28 7 50 25 66 54M135 91c-23 29-34 61-35 98M154 124c-29 8-50 26-63 54" fill="none" stroke="#6ac47e" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M54 93c-24-10-37-27-40-50 24 8 38 24 40 50zM138 98c24-11 38-29 42-54-25 8-39 26-42 54z" fill="#8be28f"/>' +
          '<path d="M69 160c15-20 36-20 51 0" fill="none" stroke="#ffc857" stroke-width="8" stroke-linecap="round"/>' +
        '</svg>',
      oz:
        '<svg viewBox="0 0 180 210" role="img" aria-label="Twister, yellow road and emerald city">' +
          '<path d="M26 55c38-30 83-28 126 6" fill="none" stroke="#fff6cf" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M51 80c31-19 62-17 92 3" fill="none" stroke="#fff6cf" stroke-width="8" stroke-linecap="round"/>' +
          '<path d="M77 102c18-9 35-8 50 2" fill="none" stroke="#fff6cf" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M81 210c8-45 16-77 23-96 16 26 32 58 48 96z" fill="#ffd84d"/>' +
          '<path d="M19 210c24-21 52-39 84-53 29 12 51 30 68 53z" fill="#2f7d4d"/>' +
          '<path d="M118 126h11v-20h14v20h12v42h-37z" fill="#00a878"/>' +
          '<path d="M129 106l8-15 6 15z" fill="#b8fff0"/>' +
        '</svg>',
      beauty:
        '<svg viewBox="0 0 180 210" role="img" aria-label="Horse in a meadow">' +
          '<path d="M0 136c37-26 72-29 106-9 25 14 50 12 74-5v88H0z" fill="#7fcf83"/>' +
          '<circle cx="134" cy="48" r="25" fill="#ffd36a"/>' +
          '<path d="M42 125c14-20 43-31 75-23 18 5 31 15 39 30-19 9-40 10-62 1-18-7-35-10-52-8z" fill="#1f1712"/>' +
          '<path d="M119 101c14-24 29-32 45-24-6 18-18 32-36 43z" fill="#1f1712"/>' +
          '<path d="M47 126l-10 38M78 131l-6 38M113 133l5 36M143 127l12 35" stroke="#1f1712" stroke-width="8" stroke-linecap="round"/>' +
          '<path d="M37 119c-8 4-15 4-23 0 6 14 15 20 28 16z" fill="#1f1712"/>' +
          '<path d="M149 83l15-12" stroke="#f5d6a0" stroke-width="5" stroke-linecap="round"/>' +
        '</svg>'
    };
    return art[id] || art.alice;
  }

  window.escapeHtml = escapeHtml;
})();
