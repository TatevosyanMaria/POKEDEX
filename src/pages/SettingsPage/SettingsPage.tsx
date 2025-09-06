import React, { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { setUser } from '../../store/authSlice';
import { ROUTES } from '../../utils/constants/routes';
import { useNavigate } from 'react-router-dom';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { patchPublicUser } from '../../services/publicUsers';
import { useUpdateAvatarMutation } from '../ProfilePage/mutations';
import { EditIcon } from '../../common/icons/EditIcon';
import type { RootState } from '../../store';

import './SettingsPage.scss';

export const SettingsPage: React.FC = () => {
  const qc = useQueryClient();
  const dispatch = useDispatch();
  const nav = useNavigate();

  const rtkUser = useSelector((s: RootState) => s.auth.user);
  const rqUser =
    (
      qc.getQueryData(['session']) as
        | { user: RootState['auth']['user'] }
        | undefined
    )?.user ?? null;
  const user = rtkUser ?? rqUser ?? null;

  const [name, setName] = useState<string>(user?.displayName ?? '');
  const [city, setCity] = useState<string>(
    localStorage.getItem('user_city') ?? ''
  );

  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const updateAvatar = useUpdateAvatarMutation();

  if (!user) {
    return (
      <div className="settings settings--light">
        <div className="settings__card">
          <h1 className="settings__title">Settings</h1>
          <p>Not signed in.</p>
        </div>
      </div>
    );
  }

  const avatarSrc =
    preview ||
    user.photoURL ||
    `https://ui-avatars.com/api/?size=96&name=${encodeURIComponent(
      user.displayName || user.email || 'U'
    )}`;

  const validateAndUploadAvatar = async (file: File) => {
    const okType = /image\/(jpeg|png|webp)/i.test(file.type);
    if (!okType) {
      toast.error('Allowed formats: JPG, PNG, WebP (SVG is not allowed).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Max file size is 5MB.');
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);
    try {
      const newUrl = await toast.promise(updateAvatar.mutateAsync(file), {
        loading: 'Uploading avatar…',
        success: 'Avatar updated!',
        error: 'Failed to upload avatar. Try again.',
      });

      const updated = { ...user, photoURL: newUrl };
      dispatch(setUser(updated));
      qc.setQueryData(['session'], { user: updated });
      await patchPublicUser(user.uid, { photoURL: newUrl });
    } finally {
      URL.revokeObjectURL(url);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const onFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const f = e.target.files?.[0];
    if (f) void validateAndUploadAvatar(f);
  };

  const onSave: React.FormEventHandler = async (e) => {
    e.preventDefault();
    try {
      const trimmed = name.trim();
      const newDisplayName: string | null = trimmed.length > 0 ? trimmed : null;

      if (newDisplayName !== (user.displayName ?? null)) {
        await updateProfile(auth.currentUser!, { displayName: newDisplayName });
        const updated = { ...user, displayName: newDisplayName };
        dispatch(setUser(updated));
        qc.setQueryData(['session'], { user: updated });
        await patchPublicUser(user.uid, { displayName: newDisplayName });
      }

      const newCity = city.trim();
      localStorage.setItem('user_city', newCity);
      await patchPublicUser(user.uid, { city: newCity || null });

      toast.success('Settings saved');
      nav(ROUTES.PROFILE);
    } catch (err) {
      console.error(err);
      toast.error('Failed to save settings');
    }
  };

  return (
    <div className="settings settings--light">
      <div className="settings__card">
        <div className="settings__header">
          <h1 className="settings__title">Settings</h1>
        </div>

        <form className="settings__form" onSubmit={onSave}>
          <div className="settings__row">
            <div className="settings__avatar-wrap">
              <img
                className={`settings__avatar ${
                  updateAvatar.isPending ? 'is-loading' : ''
                }`}
                src={avatarSrc}
                alt={user.displayName || user.email || 'User avatar'}
                width={96}
                height={96}
              />

              <input
                id="avatarInput"
                ref={fileRef}
                type="file"
                onChange={onFileChange}
                accept="image/jpeg,image/png,image/webp"
                disabled={updateAvatar.isPending}
              />

              <label
                htmlFor="avatarInput"
                className={`settings__edit-btn ${
                  updateAvatar.isPending ? 'is-disabled' : ''
                }`}
                title="Change avatar"
              >
                <EditIcon size={36} />
              </label>
            </div>

            <div className="settings__col">
              <div className="settings__hint">
                Allowed formats: JPG, PNG, WebP.
                <br /> Max size: 5MB. SVG is not allowed.
              </div>
            </div>
          </div>

          <div className="settings__stack">
            <label className="settings__field">
              <span className="settings__label">name</span>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="settings__field">
              <span className="settings__label">city</span>
              <input
                type="text"
                placeholder="Your city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <div className="settings__hint">
                Stored in your public profile.
              </div>
            </label>
          </div>

          <div className="settings__actions">
            <button
              className="btn"
              type="submit"
              disabled={updateAvatar.isPending}
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
