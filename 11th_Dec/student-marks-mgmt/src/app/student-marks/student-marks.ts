export type SubjectMarks = {
  Mathematics: number;
  Science: number;
  English: number;
};

export type StudentMarks = keyof SubjectMarks;
