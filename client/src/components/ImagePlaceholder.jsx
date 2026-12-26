// Shows the image when a source exists, otherwise a labelled box of the same size.
export default function ImagePlaceholder({ src, label, className = '' }) {
  if (src) {
    return <img className={`media ${className}`} src={src} alt={label} />;
  }
  return <div className={`media media--empty ${className}`}>{label}</div>;
}
