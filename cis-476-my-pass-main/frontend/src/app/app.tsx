import styled from '@emotion/styled';
import { Route, Routes, Link } from 'react-router-dom';
import { VaultList } from './components/VaultList';

const StyledApp = styled.div`
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    'Helvetica Neue', Arial, sans-serif;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  color: #1565c0;
`;

export function App() {
  return (
    <StyledApp>
      <header>
        <StyledLink to="/">
          <h1>MyPass</h1>
        </StyledLink>
        <p>Secure Password Management</p>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <div>
              {/* @ts-expect-error - Emotion JSX compatibility with React 19 */}
              <VaultList />
            </div>
          }
        />
      </Routes>
    </StyledApp>
  );
}

export default App;
