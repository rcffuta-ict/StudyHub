-- StudyHub: Switch 24 matched library_resources rows from old Cloudinary (dsdlafd57) to new Cloudinary (ohc6qtma)
-- ONLY run this after reviewing and approving the 24 matches.
-- Safe to run twice: each UPDATE targets the old file_url.

BEGIN;

-- Match: PHY_103_questions.pdf -> PHY 103 questions.pdf
UPDATE public.library_resources
SET course_code = 'PHY 103',
    title = 'PHY 103 Tutorial Questions (Michael Cole, 326 KB)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176038/studyhub_library/PHY_103_questions.pdf',
    file_size = 326102
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646897/studyhub_library/PHY_103_questions.pdf';

-- Match: PHY_103_Questions_and_Answer.pdf -> WINNING'20 PHY101 .pdf
UPDATE public.library_resources
SET course_code = 'PHY 103',
    title = 'PHY 103 Questions and Answers (Mislabeled PHY 101, Winning''20)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176219/studyhub_library/WINNING_20_PHY101.pdf',
    file_size = 259659
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646896/studyhub_library/PHY_103_Questions_and_Answer.pdf';

-- Match: PHY_103_Past_Questions.pdf -> PHY103 past questions.pdf
UPDATE public.library_resources
SET course_code = 'PHY 103',
    title = 'PHY 103 Tutorial Past Questions (Michael Cole, 331 KB)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176141/studyhub_library/PHY103_past_questions.pdf',
    file_size = 331247
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646894/studyhub_library/PHY_103_Past_Questions.pdf';

-- Match: PHY101_Practice_Questions_2_BY_COCOZZY_20.pdf -> PHY101 Practice Questions 2 BY COCOZZY'20.pdf
UPDATE public.library_resources
SET course_code = 'PHY 101',
    title = 'PHY 101 Tutorial 1 Practice Questions 2 (Cocozzy''20)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176136/studyhub_library/PHY101_Practice_Questions_2_BY_COCOZZY_20.pdf',
    file_size = 211471
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646892/studyhub_library/PHY101_Practice_Questions_2_BY_COCOZZY_20.pdf';

-- Match: PHY_101.pdf -> PHY-101.pdf
UPDATE public.library_resources
SET course_code = 'PHY 101',
    title = 'PHY 101 Course Outline & Dimensional Analysis',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176115/studyhub_library/PHY-101.pdf',
    file_size = 4640492
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646891/studyhub_library/PHY_101.pdf';

-- Match: PHY_101_PAST_QUESTIONS_AND_ANSWERS.pdf -> PHY 101 PAST QUESTIONS AND ANSWERS (1).pdf
UPDATE public.library_resources
SET course_code = 'PHY 101',
    title = 'PHY 101 Revision Questions and Answers (Ifekitan 2019, Copy 1)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175822/studyhub_library/PHY_101_PAST_QUESTIONS_AND_ANSWERS_1.pdf',
    file_size = 489817
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646875/studyhub_library/PHY_101_PAST_QUESTIONS_AND_ANSWERS.pdf';

-- Match: PHY_101_.pdf -> PHY 101 .pdf
UPDATE public.library_resources
SET course_code = 'PHY 101',
    title = 'PHY 101: General Physics I (Mechanics) - Ajiboye & Badmus (1.35 MB)',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175798/studyhub_library/PHY_101.pdf',
    file_size = 1412604
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646870/studyhub_library/PHY_101_.pdf';

-- Match: PHY_101___Revision_Questions.pdf -> PHY101 revision questions.pdf
UPDATE public.library_resources
SET course_code = 'PHY 101',
    title = 'PHY 101 Revision Questions (Ifekitan, 1.18 MB)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176140/studyhub_library/PHY101_revision_questions.pdf',
    file_size = 1240101
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646866/studyhub_library/PHY_101___Revision_Questions.pdf';

-- Match: MTS_101_Quadratic_Functions__Polynomials_and_Partial_Fractions.pdf -> Quadratic Functions, Polynomials and Partial Fractions.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Quadratic Equations, Polynomials and Partial Fractions',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797176153/studyhub_library/Quadratic_Functions_Polynomials_and_Partial_Fractions.pdf',
    file_size = 3465822
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646862/studyhub_library/MTS_101_Quadratic_Functions__Polynomials_and_Partial_Fractions.pdf';

-- Match: MTS_101_Course_Synopsis.pdf -> MTS 101 Course Synopsis.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Introductory Mathematics I Course Synopsis',
    level = '100 Level',
    type = 'Course outline',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175139/studyhub_library/MTS_101_Course_Synopsis.pdf',
    file_size = 268428
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646854/studyhub_library/MTS_101_Course_Synopsis.pdf';

-- Match: MTS_101___Trigonometry_Note.pdf -> MTS 101 - Trigonometry Note.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Trigonometry Handwritten Note',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175131/studyhub_library/MTS_101_-_Trigonometry_Note.pdf',
    file_size = 476909
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646853/studyhub_library/MTS_101___Trigonometry_Note.pdf';

-- Match: MTS_101___Set_Theory_Lecture_Note_1.pdf -> MTS101 Lecture Note 1 set theory.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Lecture Note 1 Set Theory (Handwritten Scan)',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175579/studyhub_library/MTS101_Lecture_Note_1_set_theory.pdf',
    file_size = 7640082
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646852/studyhub_library/MTS_101___Set_Theory_Lecture_Note_1.pdf';

-- Match: MTS_101___Sequence_and_Series__Mr__Olatunji_.pdf -> MTS 101 - Sequence and Series (Mr. Olatunji).pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Sequences and Series (Mr. Olatunji, FUTA)',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175129/studyhub_library/MTS_101_-_Sequence_and_Series_Mr._Olatunji.pdf',
    file_size = 4441881
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646838/studyhub_library/MTS_101___Sequence_and_Series__Mr__Olatunji_.pdf';

-- Match: MTS_101___Mathematical_Induction.pdf -> MTS 101 - Mathematical Induction.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Mathematical Induction Notes (Tom Davis)',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175115/studyhub_library/MTS_101_-_Mathematical_Induction.pdf',
    file_size = 146710
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646826/studyhub_library/MTS_101___Mathematical_Induction.pdf';

-- Match: MTS_101___Mathematical_Induction_Examples.pdf -> MTS 101 - Mathematical Induction Examples.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Mathematical Induction Worked Examples',
    level = '100 Level',
    type = 'Handout',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175107/studyhub_library/MTS_101_-_Mathematical_Induction_Examples.pdf',
    file_size = 44203
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646825/studyhub_library/MTS_101___Mathematical_Induction_Examples.pdf';

-- Match: MTS_101___Circular_Measure.pdf -> MTS 101 - Circular Measure.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Circular Measure Lecture Notes',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175106/studyhub_library/MTS_101_-_Circular_Measure.pdf',
    file_size = 694048
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646825/studyhub_library/MTS_101___Circular_Measure.pdf';

-- Match: MTS_101___BINOMIAL_THEOREM.pdf -> MTS 101 - BINOMIAL THEOREM.pdf
UPDATE public.library_resources
SET course_code = 'MTS 101',
    title = 'MTS 101: Binomial Theorem Lecture Notes',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797175095/studyhub_library/MTS_101_-_BINOMIAL_THEOREM.pdf',
    file_size = 3493682
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646822/studyhub_library/MTS_101___BINOMIAL_THEOREM.pdf';

-- Match: CHEM_101_past_questions_with_answers_1.pdf -> CHEM 101 past questions with answers.pdf
UPDATE public.library_resources
SET course_code = 'CHE 101',
    title = 'CHEM 101 Final Exam with Answers (Michael Cole)',
    level = '100 Level',
    type = 'Past questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174814/studyhub_library/CHEM_101_past_questions_with_answers.pdf',
    file_size = 131802
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646807/studyhub_library/CHEM_101_past_questions_with_answers_1.pdf';

-- Match: CHE101_course_outline_5.pdf -> CHE 101-2.pdf
UPDATE public.library_resources
SET course_code = 'CHE 101',
    title = 'CHE 101: Basic General Chemistry I Course Outline (v2)',
    level = '100 Level',
    type = 'Course outline',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174746/studyhub_library/CHE_101-2.pdf',
    file_size = 249967
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646806/studyhub_library/CHE101_course_outline_5.pdf';

-- Match: CHE101_Che__Equilibrium_possible_question__FAMOUS_18_1.pdf -> CHE 101 - Chemical Equilibria Extra Practice Problems.pdf
UPDATE public.library_resources
SET course_code = 'CHE 101',
    title = 'CHE 101: Chemical Equilibria Extra Practice Problems (Jasperse)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174716/studyhub_library/CHE_101_-_Chemical_Equilibria_Extra_Practice_Problems.pdf',
    file_size = 446441
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646805/studyhub_library/CHE101_Che__Equilibrium_possible_question__FAMOUS_18_1.pdf';

-- Match: CHE_101_important_5.pdf -> CHE 101 P.Q by WINNING'20.pdf
UPDATE public.library_resources
SET course_code = 'CHE 101',
    title = 'CHE 101 Practice Questions (Ifekitan / Winning''20)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174740/studyhub_library/CHE_101_P.Q_by_WINNING_20.pdf',
    file_size = 739879
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646796/studyhub_library/CHE_101_important_5.pdf';

-- Match: CHE_101_Chemical_Kinetics_from_Kehlani.pdf -> CHE 101 Chemical Kinetics.pdf
UPDATE public.library_resources
SET course_code = 'CHE 101',
    title = 'CHE 101: Chapter 14 Chemical Kinetics',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174738/studyhub_library/CHE_101_Chemical_Kinetics.pdf',
    file_size = 190076
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646778/studyhub_library/CHE_101_Chemical_Kinetics_from_Kehlani.pdf';

-- Match: Bio_101_possible_question_and_answer.pdf -> Bio 101 possible question and answer.pdf
UPDATE public.library_resources
SET course_code = 'BIO 101',
    title = 'BIO 101 Possible Questions and Answers (Balotopsy)',
    level = '100 Level',
    type = 'Practice questions',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174690/studyhub_library/Bio_101_possible_question_and_answer.pdf',
    file_size = 698986
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646620/studyhub_library/Bio_101_possible_question_and_answer.pdf';

-- Match: BIO_101___ALGAE__Mr__Abiya__S_E__.pdf -> BIO 101 - ALGAE (Mr. Abiya, S.E.).pdf
UPDATE public.library_resources
SET course_code = 'BIO 101',
    title = 'BIO 101 Lecture on Algae (Mr. Abiya, S.E.)',
    level = '100 Level',
    type = 'Lecture notes',
    file_url = 'https://res.cloudinary.com/ohc6qtma/raw/upload/v1797174683/studyhub_library/BIO_101_-_ALGAE_Mr._Abiya_S.E..pdf',
    file_size = 831747
WHERE file_url = 'https://res.cloudinary.com/dsdlafd57/raw/upload/v1784646583/studyhub_library/BIO_101___ALGAE__Mr__Abiya__S_E__.pdf';

COMMIT;
