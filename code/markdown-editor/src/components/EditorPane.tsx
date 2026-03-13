import React from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../context/ThemeContext';

interface EditorPaneProps {
  content: string;
  onChange: (value: string | undefined) => void;
  editorRef: React.RefObject<any>;
}

export const EditorPane: React.FC<EditorPaneProps> = ({ content, onChange, editorRef }) => {
  const { theme } = useTheme();

  const handleEditorDidMount = (editor: any) => {
    if (editorRef) {
      (editorRef as any).current = editor;
    }
  };

  return (
    <div className="h-full flex flex-col border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">编辑区</span>
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="markdown"
          value={content}
          onChange={onChange}
          onMount={handleEditorDidMount}
          theme={theme === 'dark' ? 'vs-dark' : 'vs'}
          options={{
            minimap: { enabled: true },
            lineNumbers: 'on',
            wordWrap: 'on',
            fontSize: 15,
            fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 24, bottom: 24 }
          }}
        />
      </div>
    </div>
  );
};
