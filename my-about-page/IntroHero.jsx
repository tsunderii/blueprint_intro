import charmPhoto from "./src/assets/scrapbook/doneory-charm.webp";
import makingMatchaPhoto from "./src/assets/scrapbook/making-matcha.webp";
import icedMatchaPhoto from "./src/assets/scrapbook/iced-matcha.webp";
import "./IntroHero.css";

function ScrapbookPrint({ className, src, alt }) {
  return (
    <figure className={`scrapbook-print ${className}`}>
      <img src={src} alt={alt} decoding="async" />
    </figure>
  );
}

export function DoneorySticker({ className }) {
  return <img className={`doneory-sticker ${className}`} src={charmPhoto} alt="" decoding="async" />;
}

export function IntroHero() {
  return (
    <section className="hero" id="about" aria-labelledby="intro-title">
      <div className="hero-copy">
        <h1 id="intro-title">
          <span>hi i'm</span>
          <strong>jasmin!</strong>
        </h1>
        <p className="hero-description">
          i'm a sophomore computer science + statistics student at uc santa cruz,
          based in the bay area.
        </p>
        <a href="#projects" className="primary-button">
          explore my work <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="scrapbook-collage">
        <span className="scrapbook-paper" aria-hidden="true" />
        <ScrapbookPrint
          className="scrapbook-print-making"
          src={makingMatchaPhoto}
          alt="Whisking matcha in a pink bowl"
        />
        <ScrapbookPrint
          className="scrapbook-print-iced"
          src={icedMatchaPhoto}
          alt="Iced matcha, a bagel, and a little blue plush"
        />
        <DoneorySticker className="doneory-sticker-hero" />
        <span className="scrapbook-sparkles" aria-hidden="true">✧<span>✦</span></span>
      </div>
    </section>
  );
}
