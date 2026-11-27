import "../styles/About.scss";

const About = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="about-page">
      <pre>
        <code>
          <span className="line-number">1</span> &lt;
          <span className="element">!DOCTYPE</span> html&gt; {"\n"}
          <span className="line-number">2</span> &lt;
          <span className="element">html</span> lang=&quot;en&quot;&gt; {"\n"}
          <span className="line-number">3</span> &nbsp;&nbsp;&lt;
          <span className="element">head</span>&gt; {"\n"}
          <span className="line-number">4</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">title</span>&gt;About Tomas Stveracek&lt;/
          <span className="element">title</span>&gt; {"\n"}
          <span className="line-number">5</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">meta</span> charSet=&quot;UTF-8&quot; /&gt; {"\n"}
          <span className="line-number">6</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">meta</span> name=&quot;viewport&quot;
          content=&quot;width=device-width, initial-scale=1.0&quot; /&gt; {"\n"}
          <span className="line-number">7</span> &nbsp;&nbsp;&lt;/
          <span className="element">head</span>&gt; {"\n"}
          <span className="line-number">8</span> &nbsp;&nbsp;&lt;
          <span className="element">body</span>&gt; {"\n"}
          <span className="line-number">9</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">header</span>&gt; {"\n"}
          <span className="line-number">10</span>{" "}
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">h1</span>&gt;About Me&lt;/
          <span className="element">h1</span>&gt; {"\n"}
          <span className="line-number">11</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;/
          <span className="element">header</span>&gt; {"\n"}
          <span className="line-number">12</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">main</span>&gt; {"\n"}
          <span className="line-number">13</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">section</span>&gt; {"\n"}
          <span className="line-number">14</span>{" "}
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">p</span>&gt;Hi, I&apos;m Tomas 😊. Frontend Web
          Developer 💻.&lt;/<span className="element">p</span>&gt; {"\n"}
          <span className="line-number">15</span>{" "}
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">p</span>&gt;In my free time, I enjoy
          cycling, hiking, bikepacking, coffee and travelling.&lt;/
          <span className="element">p</span>&gt; {"\n"}
          <span className="line-number">16</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/
          <span className="element">section</span>&gt; {"\n"}
          <span className="line-number">17</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;/
          <span className="element">main</span>&gt; {"\n"}
          <span className="line-number">18</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">footer</span>&gt; {"\n"}
          <span className="line-number">19</span>{" "}
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;
          <span className="element">p</span>&gt;&copy; {currentYear} Tomas Stveracek. All
          rights reserved.&lt;/<span className="element">p</span>&gt; {"\n"}
          <span className="line-number">20</span> &nbsp;&nbsp;&nbsp;&nbsp;&lt;/
          <span className="element">footer</span>&gt; {"\n"}
          <span className="line-number">21</span> &nbsp;&nbsp;&lt;/
          <span className="element">body</span>&gt; {"\n"}
          <span className="line-number">22</span> &lt;/
          <span className="element">html</span>&gt; {"\n"}
        </code>
      </pre>
    </div>
  );
};

export default About;
