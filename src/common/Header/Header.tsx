import React from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import type { RootState } from '../../store';
import { ROUTES } from '../../utils/constants/routes';
import { logOut } from '../../auth/actions';
import { setUser } from '../../store/authSlice';
import { replaceTeam } from '../../store/teamSlice';
import { loadTeamFromLS } from '../../store/teamStorage';
import ThemeToggle from '../ThemeToggle';

import './Header.scss';

export const Header: React.FC = () => {
  const user = useSelector((s: RootState) => s.auth.user);
  const [open, setOpen] = React.useState(false);
  const location = useLocation();

  const dispatch = useDispatch();
  const qc = useQueryClient();
  const navigate = useNavigate();

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  const closeMenu = () => setOpen(false);

  const avatar =
    user?.photoURL ||
    `https://ui-avatars.com/api/?size=32&name=${encodeURIComponent(
      user?.displayName || user?.email || 'U'
    )}`;

  const onLogout = async () => {
    try {
      await logOut();
      dispatch(setUser(null));

      dispatch(replaceTeam(loadTeamFromLS(null)));

      qc.removeQueries({ queryKey: ['session'] });
      qc.setQueryData(['session'], { user: null });

      toast.success('Signed out');
      navigate(ROUTES.POKEMONS, { replace: true });
    } catch (e) {
      toast.error('Logout failed');

      console.error('Logout failed', e);
    } finally {
      setOpen(false);
    }
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to={ROUTES.POKEMONS}
          className="site-header__brand"
          aria-label="Home"
          onClick={closeMenu}
        >
          <img
            className="site-header__logo"
            src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png"
            height={34}
            alt="PokeAPI"
          />
          <span className="site-header__brand-text">Gotta Catch Em All</span>
        </Link>

        <button
          className={`site-header__burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-header__nav ${open ? 'is-open' : ''}`}>
          <NavLink
            to={ROUTES.POKEMONS}
            onClick={closeMenu}
            className={({ isActive }) =>
              `site-header__link ${isActive ? 'is-active' : ''}`
            }
          >
            Pokemons
          </NavLink>

          <NavLink
            to={ROUTES.POKEDEX}
            onClick={closeMenu}
            className={({ isActive }) =>
              `site-header__link ${isActive ? 'is-active' : ''}`
            }
          >
            Pokedex
          </NavLink>

          <NavLink
            to={ROUTES.USERS}
            onClick={closeMenu}
            className={({ isActive }) =>
              `site-header__link ${isActive ? 'is-active' : ''}`
            }
          >
            Trainers
          </NavLink>

          <ThemeToggle />

          {user ? (
            <>
              <NavLink
                to={ROUTES.PROFILE}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-header__link ${isActive ? 'is-active' : ''}`
                }
              >
                Profile
              </NavLink>

              <NavLink
                to={ROUTES.SETTINGS}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-header__link ${isActive ? 'is-active' : ''}`
                }
              >
                Settings
              </NavLink>

              <button className="site-header__link" onClick={onLogout}>
                Log out
              </button>

              <Link
                to={ROUTES.PROFILE}
                className="site-header__avatar"
                onClick={closeMenu}
              >
                <img src={avatar} alt="avatar" width={32} height={32} />
              </Link>
            </>
          ) : (
            <>
              <NavLink
                to={ROUTES.SIGN_IN}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-header__link ${isActive ? 'is-active' : ''}`
                }
              >
                Sign in
              </NavLink>
              <NavLink
                to={ROUTES.SIGN_UP}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-header__btn ${isActive ? 'is-active' : ''}`
                }
              >
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
