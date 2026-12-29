BEGIN ;

ALTER TABLE courses
ADD COLUMN experience_level TEXT,
ADD COLUMN teaching_approach TEXT,
ADD COLUMN equipment_requirements TEXT,
ADD COLUMN practice_expectations TEXT,
ADD image_path TEXT,
ADD image_alt TEXT;

COMMIT;
