import { Link } from "react-router-dom";
import "../styles/SkillsCard.scss";

const SkillsCard = ({ title, description, link, icon, iconTone }) => {
  const content = (
    <>
      {icon && (
        <img
          src={icon}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          className={`card__icon${iconTone ? ` card__icon--${iconTone}` : ""}`}
        />
      )}
      <h3 className="card__title">{title}</h3>
      <p className="card__description">{description}</p>
    </>
  );

  if (!link) {
    return <div className="card">{content}</div>;
  }

  if (link.startsWith("/")) {
    return (
      <Link to={link} className="card">
        {content}
      </Link>
    );
  }

  return (
    <a href={link} className="card" target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
};

export default SkillsCard;
