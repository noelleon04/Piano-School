BEGIN;

UPDATE courses
SET
    image_path = '/Images/girlPiano.jpg',
    image_alt = 'A young student practising piano on an upright piano.'
WHERE course_id = 'Piano';


UPDATE courses
SET
    image_path = '/Images/owl.webp',
    image_alt = 'A cheerful owl learning new words in French and English.'
WHERE course_id = 'French';


UPDATE courses
SET
    image_path = '/Images/fox.webp',
    image_alt = 'A playful illustrated fox representing the math program.'
WHERE course_id = 'Math';


UPDATE courses
SET
    image_path = '/Images/cat.png',
    image_alt = 'A friendly illustrated cat representing the English program.'
WHERE course_id = 'English';


UPDATE courses
SET
    image_path = '/Images/trial-penguin.webp',
    image_alt = 'A cheerful penguin introducing children to Music Adventure.'
WHERE course_id = 'MusicAdventure';

COMMIT;