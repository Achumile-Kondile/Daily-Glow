import { addDays, format, startOfToday, endOfYear, eachDayOfInterval } from 'date-fns';

const verses = [
  { ref: "James 4:8", text: "Draw near to God and He will draw near to you." },
  { ref: "Proverbs 6:6", text: "Go to the ant, you sluggard; consider its ways and be wise." },
  { ref: "Colossians 3:23", text: "Whatever you do, work at it with all your heart." },
  { ref: "Psalm 119:105", text: "Your word is a lamp for my feet." },
  { ref: "Proverbs 16:3", text: "Commit to the Lord and your plans will succeed." }
];

export const generateYearlyData = () => {
  const start = startOfToday();
  const end = new Date(2026, 11, 31);
  const days = eachDayOfInterval({ start, end });

  return days.map((day, index) => ({
    date: format(day, 'yyyy-MM-dd'),
    displayDate: format(day, 'EEEE, MMMM do'),
    ...verses[index % verses.length], // This rotates the verses daily
    task: "5m Prayer + 1h Focused Coding"
  }));
};