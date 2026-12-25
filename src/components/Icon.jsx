// The site's few icons as inline SVG, so no icon stylesheet or icon font has
// to load before the page shows. The shapes are Font Awesome's own (the same
// icons the site used from its CDN stylesheet), read from its npm packages;
// only the ones named here end up in the bundle.
import {
  faFacebookF,
  faTwitter,
  faLinkedinIn,
  faInstagram,
  faYoutube,
  faPinterest,
  faTumblr,
} from '@fortawesome/free-brands-svg-icons';
import {
  faShareNodes,
  faLaptopCode,
  faMobileScreenButton,
} from '@fortawesome/free-solid-svg-icons';

const ICONS = {
  'facebook-f': faFacebookF,
  twitter: faTwitter,
  'linkedin-in': faLinkedinIn,
  instagram: faInstagram,
  youtube: faYoutube,
  pinterest: faPinterest,
  tumblr: faTumblr,
  'share-nodes': faShareNodes,
  'laptop-code': faLaptopCode,
  'mobile-screen-button': faMobileScreenButton,
};

function Icon({ name, className = '' }) {
  const def = ICONS[name];
  if (!def) return null;
  const [width, height, , , path] = def.icon;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      className={`inline-block h-[1em] w-auto align-[-0.125em] ${className}`}
    >
      <path d={Array.isArray(path) ? path.join(' ') : path} />
    </svg>
  );
}

export default Icon;
