export const getCompletedLessons = (): number[] => {
  return JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
  );
};

export const saveCompletedLesson = (lessonId: number) => {
  const completedLessons = getCompletedLessons();

  if (!completedLessons.includes(lessonId)) {
    completedLessons.push(lessonId);

    localStorage.setItem(
      "completedLessons",
      JSON.stringify(completedLessons)
    );
  }
};