import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from './utils/constants/routes';
import { PokedexPage, PokemonsPage } from './pages';
import { PokemonPage } from './pages/PokemonPage/PokemonPage';
import { Header } from './common/Header/Header';
import { RequireAuth } from './auth/RequireAuth';
import { SignUp } from './auth/SignUp/SignUp';
import { SignIn } from './auth/SignIn';
import { ProfilePage } from './pages/ProfilePage/ProfilePage';
import { UsersPage } from './pages/UsersPage/UsersPage';
import { SyncPublicUser } from './features/users/useSyncPublicUser';
import { SettingsPage } from './pages/SettingsPage/SettingsPage';

import './App.css';

export const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <SyncPublicUser />

      <Routes>
        <Route path={ROUTES.POKEMONS} element={<PokemonsPage />} />
        <Route path={ROUTES.POKEMON} element={<PokemonPage />} />

        <Route element={<RequireAuth />}>
          <Route path={ROUTES.POKEDEX} element={<PokedexPage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.USERS} element={<UsersPage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        </Route>

        <Route path={ROUTES.SIGN_IN} element={<SignIn />} />
        <Route path={ROUTES.SIGN_UP} element={<SignUp />} />

        <Route path="*" element={<Navigate to={ROUTES.POKEMONS} replace />} />
      </Routes>
    </BrowserRouter>
  );
};
