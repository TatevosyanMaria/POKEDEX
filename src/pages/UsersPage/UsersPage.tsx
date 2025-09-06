import React from 'react';
import { usePublicUsersQuery } from '../../features/users/queries';
import './UsersPage.scss';

export const UsersPage: React.FC = () => {
  const { data, isLoading, isError, refetch } = usePublicUsersQuery();

  if (isLoading) {
    return (
      <div className="users">
        <div className="users__status">Loading users…</div>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="users">
        <div className="users__status">
          Failed to load users. <button onClick={() => refetch()}>Retry</button>
        </div>
      </div>
    );
  }

  const users = data ?? [];

  return (
    <div className="users">
      <h1 className="users__title">Trainers</h1>
      {users.length === 0 ? (
        <div className="users__status">No users yet.</div>
      ) : (
        <ul className="users__grid">
          {users.map((u) => (
            <li
              key={u.uid}
              className="users__card"
              aria-label={`${u.displayName ?? u.email ?? 'User'}`}
            >
              <div className="users__head">
                <img
                  className="users__avatar"
                  src={
                    u.photoURL ||
                    `https://ui-avatars.com/api/?size=96&name=${encodeURIComponent(
                      u.displayName ?? u.email ?? 'U'
                    )}`
                  }
                  alt={u.displayName ?? u.email ?? 'avatar'}
                  width={56}
                  height={56}
                />
                <div className="users__meta">
                  <div className="users__name">{u.displayName ?? '—'}</div>
                  <div className="users__email">{u.email ?? '—'}</div>
                </div>
              </div>

              {u.team?.length ? (
                <ul className="users__team">
                  {u.team.map((p) => (
                    <li
                      key={p.id}
                      className="users__poke"
                      title={`${p.name} #${String(p.id).padStart(3, '0')}`}
                    >
                      <img src={p.image} alt={p.name} width={64} height={64} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="users__empty">No pokémon yet</div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
