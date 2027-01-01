BEGIN ;

UPDATE courses

SET
    details = $$Discover the joy of playing piano through personalized, one-to-one lessons tailored to your interests, abilities and musical goals. Whether you're a young beginner, an adult exploring a new passion or an experienced pianist looking to refine your skills, we welcome students at every stage of their musical journey. We recommend starting at age four or older.$$,

    description = $$Music is a language that we learn to read, hear and express. Students develop the ability to read sheet music, listen critically to their own playing and bring their favourite pieces to life through proper technique and musical expression. Students can also prepare for recitals and Royal Conservatory of Music (RCM) examinations.$$,

    experience_level = $$All experience levels are welcome!$$,

    teaching_approach = $$Through active listening and guided exercises, we help students understand their playing, recognize challenges and grow into independent musicians.$$,

    equipment_requirements = $$A piano or keyboard with weighted keys is recommended. A standard keyboard is perfectly suitable for beginners. Lesson books are purchased separately.$$,

    practice_expectations = $$Beginners are encouraged to practise for 10-15 minutes, 3-4 times a week.$$

WHERE course_id = 'Piano';

UPDATE courses

SET
    details = $$A little imagination, a little movement and a whole lot of music! Music Adventure introduces young children to the wonderful world of music through storytelling, interactive games and playful discoveries at the piano. These free, 30-minute weekly sessions are designed especially for Learning Jungle students aged 3–4, with children aged 1–4 welcome to participate during daycare hours.$$,

    description = $$Children discover how music can tell stories, express emotions and inspire movement. Through imaginative activities, they explore high and low sounds, recognize simple rhythms and discover patterns on the piano keyboard. Each adventure encourages curiosity, creativity and a growing appreciation for music.$$,

    experience_level = $$No experience needed. Just bring your curiosity and imagination!$$,

    teaching_approach = $$We bring music to life through storytelling, movement and interactive games, turning every lesson into a little adventure.$$,

    equipment_requirements = $$No instruments, books or additional equipment are required.$$,

    practice_expectations = $$Keep the fun going at home by singing together, clapping along to favourite songs and exploring everyday sounds.$$

WHERE course_id = 'MusicAdventure';

UPDATE courses

SET
    details = $$Bonjour! Discover the French language through engaging activities, everyday conversations and interactive learning. Our beginner-friendly French program introduces children to a new way of communicating while encouraging curiosity, participation and confidence in speaking another language.$$,

    description = $$Students explore everyday vocabulary, greetings, numbers, colours and simple sentence structures. Through listening and speaking activities, children develop their pronunciation, comprehension and confidence in using French in familiar situations.$$,

    experience_level = $$Beginners are welcome! No previous French experience is necessary.$$,

    teaching_approach = $$We make French approachable and fun through games, conversation, repetition and interactive activities.$$,

    equipment_requirements = $$A notebook, pencil and enthusiasm for learning a new language are recommended.$$,

    practice_expectations = $$Students are encouraged to practise new words and expressions for a few minutes throughout the week.$$

WHERE course_id = 'French';

UPDATE courses

SET
    details = $$Discover the patterns, puzzles and possibilities behind mathematics! Our math enrichment program helps children build confidence with numbers while developing their curiosity and problem-solving abilities. Students are encouraged to ask questions, explore different solutions and discover the reasoning behind each answer.$$,

    description = $$Students strengthen their understanding of numbers, arithmetic, patterns and logical reasoning. Through engaging challenges and practical examples, children develop the ability to break down problems, recognize relationships and approach unfamiliar questions with confidence.$$,

    experience_level = $$Students of varying mathematical abilities are welcome.$$,

    teaching_approach = $$We use guided examples, puzzles and practical activities to help students understand how and why mathematics works.$$,

    equipment_requirements = $$A notebook, pencil and eraser are recommended.$$,

    practice_expectations = $$Students are encouraged to review new concepts and complete short practice exercises throughout the week.$$

WHERE course_id = 'Math';

UPDATE courses

SET
    details = $$Every great story begins with a few words! Our English enrichment program encourages children to discover the joy of reading, writing and expressing their ideas. Through engaging stories and creative activities, students build their confidence and develop a stronger connection with language.$$,

    description = $$Students expand their vocabulary, strengthen reading comprehension and develop their writing and communication skills. Through storytelling, discussion and creative exercises, children learn to organize their thoughts, express themselves clearly and explore their imagination.$$,

    experience_level = $$Students at different stages of their English development are welcome.$$,

    teaching_approach = $$We combine storytelling, guided reading and creative activities to make language learning engaging and enjoyable.$$,

    equipment_requirements = $$A notebook, pencil and eraser are recommended.$$,

    practice_expectations = $$Students are encouraged to read regularly at home and practise expressing their ideas through short writing activities.$$

WHERE course_id = 'English';

COMMIT ;