# Mandarin Study Cards

### Description
A web application that takes the form of study cards covering all the content in the University of Calgary's Continuing Education Mandarin One course. The content is divided into pinyin sounds—where clicking on a letter pronounces the sound aloud to you—and vocabulary words and sentences. Clicking on the speaker button in the corner of the card will read the characters aloud to you, and clicking on the card will flip it over to reveal the English translation and the pinyin.

---

### 🤷 Why?
During my first co-op work term, I took the Mandarin One course at the University of Calgary to try and continue my language learning. 

I noticed between myself and my classmates how difficult it was to remember the Mandarin characters when we relied on the pinyin to learn how to say them. I started to make paper flashcards to help myself remember and study the characters.

That worked and I got better at recognizing characters, but my biggest struggle was being able to pronounce the pinyin, as some letters have very different sounds and tones than English, since Mandarin is a very musical language.

I decided that if I could improve on all the pinyin sounds, it would make sounding out the pinyin for longer sentences much easier. So, I coded a local web app where I could click on the pinyin and it would play its sound for me to practice.

Once I had completed that part, I thought that it would benefit my classmates as well, so I decided to publish the web app to share it with my teacher and classmates.

Finally, I decided to expand the web app to include all of the content we had covered in Mandarin One and made sure it could work on a phone as well. I wanted to be able to study and keep up my Mandarin skills while being busy in daily life.

My teacher was a big fan of this learning tool and asked if it would be okay to use it in her following courses and share it with more students.

Learning a language can be very difficult, and I think listening and repeating is one of the most effective ways to do so.

---

### 💻 The Process
The first thing I did was set up the pinyin page, divided between initials, finals, and compound finals as HTML pages with all of them listed in a grid. Then I made my full CSS file to design how the grid would look. I then scoured the internet to find downloadable pinyin pronunciation files to link to clicking the button. Once I put all the sounds in a folder, I created my app.js file to create the clicking = play sound file effect.

After the pinyin pages were done, I decided to include all the content from my course. First, I made a list of every category I would use and what sentence or word would be in what category. I then made a .js file for every category I came up with. Going category by category, I gave my list of words or sentences to an AI bot to put them into my format { chinese: '你好', pinyin: 'nǐ hǎo', english: 'hello' },. This saved me typing out hundreds of the same line.

After finishing and filling my .js files, I planned how I wanted the layout of the site to look, what pages lead to where, and what pages had cards and then a button to more cards. After I finished planning, I created all the HTML pages I would need and added/tidied up the CSS file to account for all of the details. I picked some nice colours for the cards to alternate through as well.

By now, I decided to go back and add some specific 'Special' pinyin sounds to my pinyin section. I also decided to add in a 'Tones' page, with a couple different examples of the same sound under different tones.

I added in the sounds for the Tones and Special pinyin the same way I did the other pinyin.

It was then time to add the sounds for all of the words and sentences, so I created the speaker icon on all the cards. I was originally going to record all of the words and sentences and just link the files like I did the pinyin, but that would have taken so long.

I started to research and found that you can use speechSynthesis in your .js file to get the web browser to use its built-in 'Siri' voice to read out the cards—this would save me hours!

So I decided to go with that and created my cards.js file to handle all the reading and what voice to use! This is also where I put in some conditions so that if the English, pinyin, or Mandarin characters were a specific length, then it would decrease their font size in order to keep them tidy and in the cards.
