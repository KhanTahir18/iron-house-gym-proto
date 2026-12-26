import Button from './Button.jsx';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import { brand, hero, enquireLink } from '../content.js';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__media">
        <ImagePlaceholder src={hero.imageSrc} label={hero.imageLabel} className="hero__image" />
      </div>
      <div className="hero__body">
        <h1 className="hero__title">
          <span className="hero__mask">
            <span className="hero__words">
              {brand.split(' ').map((word, index) => (
                <span key={word} className="hero__word">
                  {index > 0 && ' '}
                  {word}
                </span>
              ))}
            </span>
          </span>
        </h1>
        <div className="hero__aside">
          <p>{hero.intro}</p>
          <div className="hero__actions">
            <Button href={enquireLink.href}>{enquireLink.label}</Button>
            <Button href={hero.secondaryLink.href} variant="outline">
              {hero.secondaryLink.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
