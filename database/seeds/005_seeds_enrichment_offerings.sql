BEGIN;

-- Require all four courses before applying the schedule.
DO $$
BEGIN
    IF (SELECT count(*) FROM courses
        WHERE course_id IN ('Math', 'English', 'French', 'MusicAdventure')) <> 4 THEN
        RAISE EXCEPTION 'Load the enrichment courses before running this seed.';
    END IF;
END;
$$;

-- Create the new timeslots
INSERT INTO timeslot (
    day_of_week,
    start_time,
    end_time
)
VALUES
    ('Saturday', '09:30', '10:30'),
    ('Saturday', '10:30', '11:30'),
    ('Saturday', '11:30', '12:30'),
    ('Saturday', '12:30', '13:30'),
    ('Thursday', '15:00', '15:30')
ON CONFLICT (day_of_week, start_time, end_time)
DO NOTHING;
-- Keep the other Saturday hours available for future expansion.
-- Reapplying this seed restores the fixed Math and English schedule.
INSERT INTO offering (
    course_id,
    timeslot_id,
    capacity,
    is_visible,
    is_open_for_registration
)
SELECT
    c.id,
    t.timeslot_id,
    10,
    t.start_time = schedule.open_time,
    t.start_time = schedule.open_time
FROM courses AS c
JOIN (VALUES
    ('Math', TIME '09:30'),
    ('English', TIME '10:30')
) AS schedule(course_code, open_time) ON schedule.course_code = c.course_id
CROSS JOIN timeslot AS t
WHERE t.day_of_week = 'Saturday'
    AND t.start_time IN (
        '09:30',
        '10:30',
        '11:30',
        '12:30'
    )
    AND t.end_time - t.start_time = INTERVAL '1 hour'
ON CONFLICT (course_id, timeslot_id)
DO UPDATE SET
    is_visible = EXCLUDED.is_visible,
    is_open_for_registration = EXCLUDED.is_open_for_registration;




INSERT INTO offering (
    course_id,
    timeslot_id,
    capacity,
    is_visible,
    is_open_for_registration
)
SELECT
    c.id,
    t.timeslot_id,
    10,
    TRUE,
    TRUE
FROM courses AS c
CROSS JOIN timeslot AS t
WHERE c.course_id = 'French'
    AND t.day_of_week = 'Saturday'
    AND t.start_time IN (
        '09:30',
        '10:30',
        '11:30'
    )
    AND t.end_time - t.start_time = INTERVAL '1 hour'
ON CONFLICT (course_id, timeslot_id)
DO NOTHING;

-- Preserve the offering ID and registrations on databases with the old slot.
-- If both durations already exist the unique constraint stops the transaction.
UPDATE offering AS o
SET timeslot_id = new_slot.timeslot_id
FROM courses AS c, timeslot AS old_slot, timeslot AS new_slot
WHERE o.course_id = c.id AND c.course_id = 'MusicAdventure'
    AND o.timeslot_id = old_slot.timeslot_id
    AND old_slot.day_of_week = 'Thursday'
    AND old_slot.start_time = '15:00' AND old_slot.end_time = '15:15'
    AND new_slot.day_of_week = 'Thursday'
    AND new_slot.start_time = '15:00' AND new_slot.end_time = '15:30';

UPDATE courses
SET details = replace(details, '15-minute', '30-minute'),
    description = replace(description, '15-minute', '30-minute'),
    format_summary = 'Free 30-minute music classes for Learning Jungle students on Thursdays from 3:00 to 3:30 PM.'
WHERE course_id = 'MusicAdventure';

INSERT INTO offering (
    course_id,
    timeslot_id,
    capacity,
    is_visible,
    is_open_for_registration
)
SELECT
    c.id,
    t.timeslot_id,
    5,
    TRUE,
    TRUE
FROM courses AS c
CROSS JOIN timeslot AS t
WHERE c.course_id = 'MusicAdventure'
    AND t.day_of_week = 'Thursday'
    AND t.start_time = '15:00'
    AND t.end_time = '15:30'
ON CONFLICT (course_id, timeslot_id)
DO NOTHING;

COMMIT;


