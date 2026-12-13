import Link from 'next/link';
import LINKS from 'utils/constants/links';
import { LOGO_IMAGE_PATH } from 'utils/constants/image-paths';
import { NEW_IMAGE_PATH } from 'utils/constants/image-paths';

import QUERY_PARAMS from 'utils/constants/query-params';
import STATIC_MOVIE_CATEGORIES from 'utils/constants/static-movie-categories';

const Logo = () => (
  <>
    {/* New Logo pointing to the other version of your website */}
    <a href="https://flixwave.lol/" target="_blank" rel="noopener noreferrer" className="new-logo-link">
      <img
        className="logo-img"
        src={NEW_IMAGE_PATH}
        alt="Other version website logo"
      />
    </a>

    {/* Current Logo */}
    <Link
      href={{
        pathname: LINKS.HOME.HREF,
        query: {
          [QUERY_PARAMS.CATEGORY]: STATIC_MOVIE_CATEGORIES[0].name,
          [QUERY_PARAMS.PAGE]: 1
        }
      }}
      legacyBehavior>
      <a>
        <picture>
          <source srcSet={LOGO_IMAGE_PATH} media='(min-width: 80em)' />
          <img
            className='logo-img'
            width='150'
            height='150'
            src={LOGO_IMAGE_PATH}
            alt='movie ticket' />
        </picture>
      </a>
    </Link>
    <style jsx>{`
      a {
        width: 100%;
        height: 18rem;
        display: grid;
        place-items: center;
        margin-bottom: 2rem;
      }

      .new-logo-link {
        width: 100%;
        margin-bottom: 1rem;
        display: flex;
        justify-content: center;
      }

      .logo-img {
        max-width: 75%;
        height: auto;
      }
    `}</style>
  </>
);

export default Logo;
