import { Fragment } from "react";
import "../styles/Home.scss";

const name = "Tomas Stveracek";
const role = "Frontend Developer";
const location = "Czechia";
const skills = [
  "HTML5",
  "CSS3",
  "SASS",
  "TailwindCSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "PHP",
  "Twig",
  "GSAP",
  "Alpine.js",
  "Swiper.js",
  "WordPress",
  "Shoptet",
  "Figma",
  "Adobe Photoshop",
];

const SKILLS_PER_LINE = 5;

const indent = (level) => " ".repeat(level * 2);
const str = (value) => <span className="string">&quot;{value}&quot;</span>;
const kw = (value) => <span className="keyword">{value}</span>;
const v = (value) => <span className="variable">{value}</span>;
const el = (value) => <span className="element">{value}</span>;

const skillLines = [];
for (let i = 0; i < skills.length; i += SKILLS_PER_LINE) {
  const chunk = skills.slice(i, i + SKILLS_PER_LINE);
  const isFirst = i === 0;
  const isLast = i + SKILLS_PER_LINE >= skills.length;
  const items = chunk.map((skill) => `"${skill}"`).join(", ");
  skillLines.push({
    level: isFirst ? 1 : 2,
    content: (
      <>
        {isFirst && (
          <>
            {kw("const")} {v("skills")} ={" "}
          </>
        )}
        <span className="array">
          {isFirst && "["}
          {items}
          {isLast ? "]" : ","}
        </span>
        {isLast && ";"}
      </>
    ),
  });
}

const lines = [
  {
    level: 0,
    content: (
      <>
        {kw("import")} React {kw("from")} {str("react")};
      </>
    ),
  },
  { level: 0, content: null },
  {
    level: 0,
    content: (
      <>
        {kw("const")} {v("Person")} = () =&gt; {"{"}
      </>
    ),
  },
  {
    level: 1,
    content: (
      <>
        {kw("const")} {v("name")} = {str(name)};
      </>
    ),
  },
  {
    level: 1,
    content: (
      <>
        {kw("const")} {v("role")} = {str(role)};
      </>
    ),
  },
  {
    level: 1,
    content: (
      <>
        {kw("const")} {v("location")} = {str(location)};
      </>
    ),
  },
  ...skillLines,
  { level: 1, content: <>{kw("return")} (</> },
  { level: 2, content: <>&lt;{el("div")}&gt;</> },
  {
    level: 3,
    content: (
      <>
        &lt;{el("h1")}&gt;My name is {"{"}
        {v("name")}
        {"}"}.&lt;/{el("h1")}&gt;
      </>
    ),
  },
  {
    level: 3,
    content: (
      <>
        &lt;{el("p")}&gt;I am a {"{"}
        {v("role")}
        {"}"} based in {"{"}
        {v("location")}
        {"}"}.&lt;/{el("p")}&gt;
      </>
    ),
  },
  {
    level: 3,
    content: (
      <>
        &lt;{el("p")}&gt;Skills: {"{"}
        {v("skills")}.join(&quot;, &quot;){"}"}.&lt;/{el("p")}&gt;
      </>
    ),
  },
  { level: 2, content: <>&lt;/{el("div")}&gt;</> },
  { level: 1, content: <>);</> },
  { level: 0, content: <>{"};"}</> },
  {
    level: 0,
    content: (
      <>
        {kw("export default")} {v("Person")};
      </>
    ),
  },
];

const Home = () => {
  return (
    <div className="home-page">
      <pre>
        <code>
          {lines.map((line, index) => (
            <Fragment key={index}>
              <span className="line-number">{index + 1}</span>{" "}
              {indent(line.level)}
              {line.content}
              {index < lines.length - 1 && "\n"}
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  );
};

export default Home;
