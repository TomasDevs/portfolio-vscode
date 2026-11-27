import "../styles/Timeline.scss";

const Timeline = () => {
  const events = [
    {
      date: "September 2025 – Present",
      title: "Master's Degree in Information Science at CZU Prague",
      description:
        "Part-time Master's (Ing.) studies at the Faculty of Economics and Management, Czech University of Life Sciences Prague. Expected graduation in 2027.",
    },
    {
      date: "September 2022 – June 2025",
      title: "Bachelor's Degree in Applied Informatics",
      description:
        "Part-time studies at College of Polytechnics Jihlava, completed with a Bachelor's degree.",
    },
    {
      date: "February 2025 – Present",
      title: "Frontend Developer at PORTA",
      description: "Working as a Frontend Developer at PORTA in Brno.",
    },
    {
      date: "October 2024",
      title: "Launched Personal Portfolio",
      description: "Launched my portfolio with React to showcase my projects.",
    },
    {
      date: "September 2024",
      title: "Developed News App with NYT API",
      description: "Built a news app using React and the NYT API.",
    },
    {
      date: "November 2023",
      title: "Published First Dev.to Article",
      description: "Shared my first article on Dev.to.",
    },
    {
      date: "October 2019 – January 2025",
      title: "Frontend Developer at WEBHOUSE",
      description:
        "Spent more than five years as a Frontend Developer at WEBHOUSE, s.r.o. in Jihlava.",
    },
    {
      date: "August 2019 – September 2019",
      title: "First Commercial Job: Junior Software Developer at NUVIA",
      description:
        "Started my career as a Junior Software Developer at NUVIA in Třebíč.",
    },
  ];

  return (
    <div className="timeline-page">
      <h2 className="timeline-page__title">Timeline</h2>
      <ul className="timeline">
        {events.map((event, index) => (
          <li key={index} className="timeline__event">
            <span className="timeline__date">{event.date}</span>
            <h3 className="timeline__title">{event.title}</h3>
            <p className="timeline__description">{event.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;
