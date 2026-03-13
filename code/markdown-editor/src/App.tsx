import React from 'react';
import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from './context/ThemeContext';
import { EditorProvider } from './context/EditorContext';
import { EditorPage } from './pages/EditorPage';

const App: React.FC = () => {
  return (
    <HeroUIProvider>
      <ThemeProvider>
        <EditorProvider>
          <EditorPage />
        </EditorProvider>
      </ThemeProvider>
    </HeroUIProvider>
  );
};

export default App;
