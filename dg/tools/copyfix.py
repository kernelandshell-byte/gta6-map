# Copy pass for the NLM Play blocks. Run after gen.py/gen2.py and before fontfix.py:
#   python3 copyfix.py out/block_guess.html out/block_cover.html out/block_ro.html out/block_hub.html
# Every pair must match somewhere, so a generator change that breaks a match fails loudly.
import sys

R = [
# ---------- Guess the Game ----------
('<p class="lede">One frame from an official trailer, zoomed way in. You get six guesses, and every miss zooms out and hands you a clue.</p>',
 '<p class="lede">We zoomed in way too far. Name the game in six tries, and every miss gives you a bit more to work with.</p>'),
('Loading today&rsquo;s frame&hellip;', 'Loading today&rsquo;s game&hellip;'),
('alt="Mystery frame from a game trailer"', 'alt="Today&rsquo;s mystery game, zoomed in"'),
('<p>Every day there&rsquo;s one new game to guess. You start on a tight crop of a single frame. Type a title and pick it from the list. Get it wrong (or hit Skip) and the picture zooms out a step and a clue unlocks: first the release year, then the genre, then the developer, then the first letter. After five misses you see the whole frame, and you get one last shot.</p>',
 '<p>Type a game, pick it from the list and hit Guess. Wrong? We zoom out a bit and throw you a clue: the year, then the genre, then who made it, then the first letter. Your sixth and last try gets the whole picture.</p>'),
('<h2>Where the frames come from</h2>', '<h2>What&rsquo;s in the pool</h2>'),
('<p>Every picture is a frame we pulled from that game&rsquo;s official trailer, and we picked shots that aren&rsquo;t the obvious hero moment. The pool mixes big 2026 releases with older games people still play, from indie hits to the usual blockbusters. A new game drops every day at midnight UTC.</p>',
 '<p>This year&rsquo;s big releases, older stuff people still play, tiny indies and the usual blockbusters. We skip the obvious hero shots, so don&rsquo;t expect it to be easy. New game every day at midnight UTC.</p>'),
# ---------- Pixel Cover ----------
('<p class="lede">A game&rsquo;s cover art, crushed down to a handful of pixels. Six guesses, and every miss sharpens the picture and hands you a clue.</p>',
 '<p class="lede">Box art, but crunchy. Name the game in six tries, and it sharpens up a little every time you miss.</p>'),
('<p>Every day there&rsquo;s one new game to guess. You start on a cover squashed down to a few chunky pixels. Type a title and pick it from the list. Get it wrong (or hit Skip) and the picture gets sharper and a clue unlocks: first the release year, then the genre, then the developer, then the first letter. After five misses you see the real cover, and you get one last shot.</p>',
 '<p>Type a game, pick it from the list and hit Guess. Wrong? The cover gets sharper and you get a clue: the year, then the genre, then who made it, then the first letter. Your sixth and last try gets the real cover.</p>'),
('<h2>Where the covers come from</h2>', '<h2>What&rsquo;s in the pool</h2>'),
('<p>Every picture is the game&rsquo;s official store cover. Yes, the logo is on it, which is why the first few steps are so blocky. The pool mixes big 2026 releases with older games people still play, and it never uses the same game as today&rsquo;s Guess the Game. A new cover drops every day at midnight UTC.</p>',
 '<p>Official store covers, so yes, the logo&rsquo;s in there somewhere. That&rsquo;s why the first steps are so blocky. It&rsquo;s never the same game as today&rsquo;s Guess the Game, and a new cover drops every day at midnight UTC.</p>'),
# ---------- shared by Guess the Game and Pixel Cover ----------
('<p>A yellow mark means you picked a game from the right series, just not the right one. Results are saved in your browser, so your streak and stats stick around. Missed a day? Past games has every earlier puzzle.</p>',
 '<p>Yellow means right series, wrong game. Your streak and stats save in your browser, and Past games has every puzzle you missed.</p>'),
('<p>When you&rsquo;re done you can copy a spoiler-free result, or post it straight to <a href="https://www.reddit.com/r/neonlightsmedia/" target="_blank" rel="noopener">r/neonlightsmedia</a> and see how everyone else did. Into ranking games instead? Try the <a href="/tier-list-maker">tier list maker</a>.</p>',
 '<p>Done? Copy your result (no spoilers) or post it on <a href="https://www.reddit.com/r/neonlightsmedia/" target="_blank" rel="noopener">r/neonlightsmedia</a> and see how everyone else got on. More into ranking games? Try the <a href="/tier-list-maker">tier list maker</a>.</p>'),
("No match. Try another name or Skip.", "Can&rsquo;t find that one. Try another name, or skip."),
("msg('You already tried that one.')", "msg('Already tried that one.')"),
("'<span>after miss '+(i+1)+'</span>'", "'<span>after '+(i+1)+(i?' misses':' miss')+'</span>'"),
('<span>after miss 1</span>', '<span>after 1 miss</span>'),
('<span>after miss 2</span>', '<span>after 2 misses</span>'),
('<span>after miss 3</span>', '<span>after 3 misses</span>'),
('<span>after miss 4</span>', '<span>after 4 misses</span>'),
('placeholder="Type a game&hellip;"', 'placeholder="Which game is it?"'),
# ---------- Release Order ----------
('<p class="lede">Five games. Put them in the order they came out, newest at the top. You get three tries, and every game you place right locks in and shows its year.</p>',
 '<p class="lede">Think you know your release dates? Put these five in order, newest on top. You&rsquo;ve got three tries.</p>'),
('<p>Use the arrows to move each game up or down until the list runs from the newest release at the top to the oldest at the bottom, then hit Check order. Games in the right spot turn green, lock in place and show their release year, which usually helps you sort out the rest. You get three checks.</p>',
 '<p>Shuffle the games with the arrows, then hit Check order. Anything in the right spot turns green, locks and shows its year, which makes the rest a lot easier to place.</p>'),
('<p>The year is the first full release of that exact game, not an early access date or a later remaster. Everything you play is saved in your browser, and Past games has every earlier puzzle.</p>',
 '<p>We go by the first full release of that exact game, so early access and remasters don&rsquo;t count. Your results save in your browser, and Past games has every puzzle you missed.</p>'),
('<p>Release Order is part of <a href="/play">NLM Play</a>, next to <a href="/daily-game">Guess the Game</a> and <a href="/pixel-cover">Pixel Cover</a>. Finish at least one of them a day to keep your streak going.</p>',
 '<p>Release Order is one of three <a href="/play">NLM Play</a> games, next to <a href="/daily-game">Guess the Game</a> and <a href="/pixel-cover">Pixel Cover</a>. Play any of them each day and your streak keeps going.</p>'),
("'Every game in the right spot.'", "'All five in the right spot.'"),
# ---------- stats and past games (all three) ----------
('Streaks count days you won in a row, using the daily game for each date.', 'Your streak here only counts wins in a row.'),
('Green is a win, red a miss, yellow still in progress.', 'Green you got, red you didn&rsquo;t, yellow you started.'),
('Next game in <b class="cd">', 'New game in <b class="cd">'),
# ---------- NLM Play hub ----------
('<p class="lede">Three quick daily games about games. New puzzles every day at midnight UTC, and your streak keeps going as long as you finish at least one.</p>',
 '<p class="lede">Three quick games about games, new every day. Play one a day and your streak stays alive.</p>'),
('<p>Name the game from one zoomed-in frame of its trailer.</p>', '<p>Name the game from a crop that&rsquo;s way too close.</p>'),
('<p>Name the game from its cover art, starting at a handful of pixels.</p>', '<p>Name the game from its box art, pixels and all.</p>'),
('<p>Put five games in the order they came out. Three tries.</p>', '<p>Which came out first? Sort five games, three tries.</p>'),
('<h2>How NLM Play works</h2>', '<h2>How it works</h2>'),
('<p>Every day at midnight UTC there&rsquo;s a new Guess the Game, a new Pixel Cover and a new Release Order. Everyone gets the same puzzles, so you can compare results with friends or on <a href="https://www.reddit.com/r/neonlightsmedia/" target="_blank" rel="noopener">r/neonlightsmedia</a>. Each game takes a minute or two.</p>',
 '<p>New puzzles drop every day at midnight UTC, and everyone gets the same ones, so you can compare with friends or on <a href="https://www.reddit.com/r/neonlightsmedia/" target="_blank" rel="noopener">r/neonlightsmedia</a>. Each one takes a minute or two.</p>'),
('<p>Your streak counts the days in a row you finished at least one of the three games, win or lose. Miss a whole day and it starts over. Each game also keeps its own win streak in its Stats. Everything is saved in your browser, so there&rsquo;s no account to make, but switching phones or clearing your browser data resets it.</p>',
 '<p>Finish at least one game a day, win or lose, and your streak goes up. Skip a whole day and it&rsquo;s back to zero. It all saves in your browser, so there&rsquo;s no account, but a new phone or cleared browser data means starting fresh.</p>'),
('<p>Every game has a Past games button with all earlier puzzles. Playing old ones doesn&rsquo;t count toward your streak, but it&rsquo;s a good way to warm up. Into ranking games instead? Try the <a href="/tier-list-maker">tier list maker</a>.</p>',
 '<p>Every game has a Past games button. Old puzzles don&rsquo;t count for your streak, but they&rsquo;re decent practice. More into ranking games? Try the <a href="/tier-list-maker">tier list maker</a>.</p>'),
]

# structured-data descriptions (what Google and link previews read)
R += [
('"description":"A free daily guessing game: name the video game from one zoomed-in frame of its official trailer, with six guesses and a clue after every miss."',
 '"description":"A free daily game: name the video game from a tight, zoomed-in crop in six tries, with a clue after every miss."'),
]

R += [
('"description":"A free daily guessing game: name the video game from its pixelated cover art, with six guesses and a sharper picture and a clue after every miss."',
 '"description":"A free daily game: name the video game from its pixelated box art in six tries, with a clue after every miss."'),
]

def main(files):
    used = [0] * len(R)
    for f in files:
        s = open(f).read()
        for i, (a, b) in enumerate(R):
            if a in s:
                s = s.replace(a, b)
                used[i] += 1
        open(f, 'w').write(s)
    missing = [R[i][0][:80] for i, u in enumerate(used) if not u]
    if missing:
        print('NOT FOUND:')
        for m in missing:
            print('  ', m)
        sys.exit(1)
    print('ok', len(R), 'replacements')

if __name__ == '__main__':
    main(sys.argv[1:])
