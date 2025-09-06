import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import type { RootState } from '../../store';
import { clearTeam, removeFromTeam } from '../../store/teamSlice';

import './ProfilePage.scss';

export const ProfilePage: React.FC = () => {
  const rtkUser = useSelector((s: RootState) => s.auth.user);
  const qc = useQueryClient();
  const rqUser =
    (
      qc.getQueryData(['session']) as
        | { user: RootState['auth']['user'] }
        | undefined
    )?.user ?? null;
  const user = rtkUser ?? rqUser ?? null;

  const team = useSelector((s: RootState) => s.team.items);
  const dispatch = useDispatch();

  const onRemove = (id: number) => {
    dispatch(removeFromTeam(id));
    toast.success('Removed from team');
  };

  const onClear = () => {
    dispatch(clearTeam());
    toast.success('Team cleared');
  };

  if (!user) {
    return (
      <div className="profile profile--light">
        <div className="profile__card">
          <h1 className="profile__title">Profile</h1>
          <p>Not signed in.</p>
        </div>
      </div>
    );
  }

  const avatarSrc =
    user.photoURL ||
    `https://ui-avatars.com/api/?size=96&name=${encodeURIComponent(
      user.displayName || user.email || 'U'
    )}`;

  const MAX = 6;
  const size = team.length;
  const left = Math.max(0, MAX - size);
  const pct = Math.round((size / MAX) * 100);

  return (
    <div className="profile profile--light">
      <div className="profile__card">
        <div className="profile__header">
          <h1 className="profile__title">Your profile</h1>
        </div>

        <div className="profile__row">
          <img
            className="profile__avatar"
            src={avatarSrc}
            alt={user.displayName || user.email || 'User avatar'}
            width={96}
            height={96}
          />

          <div className="profile__info">
            <div className="profile__field">
              <span className="profile__label">name</span>
              <div className="profile__text">{user.displayName || '—'}</div>
            </div>
            <div className="profile__field">
              <span className="profile__label">email</span>
              <div className="profile__text">{user.email || '—'}</div>
            </div>
          </div>
        </div>

        <section className="profile__summary" aria-label="Trainer summary">
          <div className="profile__meter" aria-hidden="true">
            <div className="profile__meter-fill" style={{ width: `${pct}%` }} />
          </div>

          <ul className="profile__pills" role="list">
            <li className="pill">
              <span className="pill__label">Team</span>
              <strong className="pill__value">
                {size}/{MAX}
              </strong>
            </li>
            <li className="pill">
              <span className="pill__label">Slots left</span>
              <strong className="pill__value">{left}</strong>
            </li>
            <li className="pill">
              <span className="pill__label">Trainer</span>
              <strong className="pill__value">
                {(user.displayName || user.email || '—').toString()}
              </strong>
            </li>
          </ul>
        </section>

        <h2 className="profile__subtitle">Your team</h2>

        {team.length === 0 ? (
          <div className="profile__team-empty">
            Your team is empty. Open any Pokémon and press “Add to team”.
          </div>
        ) : (
          <>
            <div className="profile__team-actions">
              <button className="btn btn--danger" onClick={onClear}>
                Clear team
              </button>
            </div>

            <ul className="profile__team">
              {team.map((p) => (
                <li key={p.id} className="profile__team-item">
                  <img src={p.image} alt={p.name} width={48} height={48} />
                  <div className="profile__team-name">{p.name}</div>
                  <div className="profile__team-id">
                    #{String(p.id).padStart(3, '0')}
                  </div>
                  <button
                    className="profile__team-remove"
                    onClick={() => onRemove(p.id)}
                    aria-label={`Remove ${p.name} from team`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};
