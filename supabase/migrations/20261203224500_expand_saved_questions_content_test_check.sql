-- Expand content_test check constraint from 1..5 to 1..50 so bookmarking works across all 25/50 exams
ALTER TABLE public.user_saved_questions
  DROP CONSTRAINT IF EXISTS user_saved_questions_content_test_check;

ALTER TABLE public.user_saved_questions
  ADD CONSTRAINT user_saved_questions_content_test_check
  CHECK (content_test >= 1 AND content_test <= 50);

NOTIFY pgrst, 'reload schema';
