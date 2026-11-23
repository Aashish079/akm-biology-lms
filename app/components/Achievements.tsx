const achievements = [
  {
    id: 1,
    name: "Prensi",
    stat: "Rank 311",
    detail: "149.75 Marks",
    content: "I secured Rank 311 with 149.75 marks! Thank you so much, Sir, for your constant guidance, support, and encouragement throughout my preparation.",
  },
  {
    id: 2,
    name: "Shishir Malla",
    content: "Thank you, Sir, for supporting me all along. I am truly grateful to have had your mentorship on this journey.",
  },
  {
    id: 3,
    name: "Ritesh Deo",
    stat: "38/40",
    detail: "Botany Score",
    content: "I thoroughly enjoyed your Botany classes and scored 38 thanks to your teaching. Thank you for being the best Botany teacher!",
  },
  {
    id: 4,
    name: "Dhananjay Yadav",
    stat: "Rank 394",
    detail: "CEE",
    content: "Because of your guidance and constant support, I secured Rank 394 in the CEE. Thank you so much, Sir!",
  },
  {
    id: 5,
    name: "Rajkishor",
    content: "Thank you very much, Sir. You have played one of the most important roles in shaping my journey toward becoming a doctor. Your guidance, dedication, and belief in me have contributed more than words can express. Achieving my dream of becoming a doctor will always carry a part of your contribution. Thank you for being more than just a teacher—thank you for being an inspiration.",
  },
  {
    id: 6,
    name: "Sandesh Pant",
    content: "Thank you, Sir, for your extraordinary guidance. I feel truly fortunate to have a mentor like you. You are an exemplary entrance preparation teacher in our minds—someone who truly knows how to make complex concepts clear and understandable for students.",
  },
  {
    id: 7,
    name: "Sagar Yadav",
    stat: "Rank 76",
    detail: "Fresher Batch",
    content: "I joined your Fresher Batch and secured Rank 76! I will forever be grateful to you and want to thank you wholeheartedly for helping me achieve this result.",
  },
  {
    id: 8,
    name: "Zenith",
    stat: "Scholar",
    detail: "CEE 2083",
    content: "Words are insufficient to thank you, Sir. Your guidance during my preparation made my Botany so strong that I easily attempted all 40 questions and got every single one right. While I was nervous about my Chemistry marks, my Botany score carried me through. Teachers like you are a real gem. I will always remember your motivation during every difficult phase, which gave me the confidence to face the toughest exam of my life.",
  },
];

interface AchievementsProps {
  className?: string;
}

export default function Achievements({ className = "" }: AchievementsProps) {
  return (
    <section className={`relative py-20 lg:py-28 w-full ${className}`}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            CEE 2083 Results
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Recent Achievements by Our Students in <span className="text-emerald-600">CEE 2083</span>
          </h2>
          <p className="text-lg text-gray-600">
            Hard work, guidance, and belief. Here&apos;s what our students achieved and what they have to say.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {achievements.map((item) => (
            <figure
              key={item.id}
              className="break-inside-avoid mb-6 bg-white rounded-3xl p-7 shadow-sm border border-gray-100 hover:shadow-xl hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote icon + highlight */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <svg className="w-10 h-10 text-emerald-200 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.983 3v7.391C9.983 16.095 6.252 19.961 1 21l-.995-2.151C2.437 17.932 4 15.211 4 13H0V3h9.983zM24 3v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151C16.437 17.932 18 15.211 18 13h-3.983V3H24z" />
                </svg>
                {item.stat && (
                  <div className="text-right bg-gradient-to-br from-amber-300 to-yellow-200 rounded-2xl px-4 py-2 shadow-sm shadow-amber-200">
                    <div className="text-lg font-extrabold text-amber-950 leading-tight">{item.stat}</div>
                    <div className="text-xs font-medium text-amber-800">{item.detail}</div>
                  </div>
                )}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 leading-relaxed mb-6">{item.content}</blockquote>

              {/* Author */}
              <figcaption className="flex items-center gap-3 pt-5 border-t border-gray-100">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{item.name}</div>
                  <div className="text-sm text-emerald-600 font-medium">CEE 2083</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
