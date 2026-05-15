# React TypeScript Starter

Enterprise-ready React starter built with Vite, TypeScript, React Router, Zustand, and a reusable `fetch()` API client.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Zustand
- Native `fetch()` for API calls
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Preview production build:

```bash
npm run preview
```

## Environment Variables

Create a `.env` file when connecting to a real backend:

```bash
VITE_API_BASE_URL=http://localhost:3000/api
```

If `VITE_API_BASE_URL` is not set, the API client defaults to `/api`.

## Project Structure

```text
src/
  app/
    layouts/          Application shell layouts
    providers/        Global app providers
    router/           Route definitions and guards
  features/
    auth/
      api/            Auth API functions
      store/          Zustand auth state
      types/          Auth domain types
  pages/              Route-level page components
  shared/
    api/              Shared API client and config
    components/       Reusable UI components
    types/            Shared TypeScript types
  assets/             Static assets
  App.tsx             App composition root
  main.tsx            React entry point
  index.css           Global styles
```

## Routing Flow

Routes are defined in `src/app/router/routes.tsx`.

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Redirects to `/dashboard` |
| `/login` | Public | Demo login screen |
| `/dashboard` | Authenticated users | Main protected dashboard |
| `/admin` | Admin only | Role-protected admin page |
| `/unauthorized` | Public | 403-style access denied page |
| `*` | Public | 404 page |

## Auth Flow

Authentication state lives in `src/features/auth/store/auth.store.ts`.

Current demo users:

| Email | Role |
| --- | --- |
| `admin@app.com` | `admin` |
| `user@app.com` | `user` |

Any password works in the demo login. The store persists the authenticated user and token using Zustand persist middleware under the `starter-auth` key.

Production integration flow:

1. Replace the demo login logic in `auth.store.ts` with `authApi.login()`.
2. Store the returned user and access token in Zustand.
3. Add token headers to `src/shared/api/httpClient.ts`.
4. Add refresh-token or logout handling based on backend requirements.

## Authorization Flow

Route authorization is handled by `src/app/router/ProtectedRoute.tsx`.

Use it without roles for authenticated-only pages:

```tsx
{
  element: <ProtectedRoute />,
  children: [{ path: 'dashboard', element: <DashboardPage /> }],
}
```

Use `allowedRoles` for role-based authorization:

```tsx
{
  element: <ProtectedRoute allowedRoles={['admin']} />,
  children: [{ path: 'admin', element: <AdminPage /> }],
}
```

Behavior:

- Unauthenticated users are redirected to `/login`.
- Authenticated users without the required role are redirected to `/unauthorized`.
- Valid users render the child route through `<Outlet />`.

## API Client

The shared API client is located at `src/shared/api/httpClient.ts`.

It provides typed helpers:

```ts
apiClient.get<TResponse>('/users')
apiClient.post<TResponse, TBody>('/users', body)
apiClient.put<TResponse, TBody>('/users/1', body)
apiClient.patch<TResponse, TBody>('/users/1', body)
apiClient.delete<TResponse>('/users/1')
```

Errors throw an `ApiError` with:

- `status`
- `payload`
- `message`

Feature APIs should wrap shared client calls. Example:

```ts
export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<LoginResponse, LoginCredentials>('/auth/login', credentials),
}
```

## State Management

Zustand is used for lightweight global state.

Recommended pattern:

- Keep feature-specific state inside `src/features/<feature>/store`.
- Keep server communication inside `src/features/<feature>/api`.
- Keep TypeScript contracts inside `src/features/<feature>/types`.
- Avoid putting all app state into one global store.

## Adding a New Feature

Example feature structure:

```text
src/features/users/
  api/
    users.api.ts
  store/
    users.store.ts
  types/
    users.types.ts
```

Suggested flow:

1. Define domain types in `types`.
2. Add backend calls in `api`.
3. Add feature state in `store` only if multiple components need it.
4. Create route-level UI in `src/pages`.
5. Register the route in `src/app/router/routes.tsx`.
6. Protect the route with `ProtectedRoute` when needed.

## Styling

Global styles live in `src/index.css`.

The starter uses plain CSS to keep the base lightweight. For larger projects, you can introduce a design system folder such as:

```text
src/shared/components/
src/shared/styles/
src/shared/theme/
```

## Code Quality

Before pushing changes, run:

```bash
npm run lint
npm run build
```

`npm run build` runs TypeScript project checks and creates the production Vite bundle.

## Recommended Production Next Steps

- Connect `authApi.login()` to the real backend.
- Add authenticated request headers in the API client.
- Add token refresh or session expiry handling.
- Add loading and error states for async pages.
- Add unit and integration tests.
- Add route-level lazy loading for larger apps.
