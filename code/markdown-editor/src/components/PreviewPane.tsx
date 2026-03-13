import React, { useMemo } from 'react';
import { marked } from 'marked';

interface PreviewPaneProps {
  content: string;
}

marked.setOptions({
  breaks: true,
  gfm: true
});

export const PreviewPane: React.FC<PreviewPaneProps> = ({ content }) => {
  const renderedContent = useMemo(() => {
    return marked(content);
  }, [content]);

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">预览区</span>
      </div>
      <div 
        className="flex-1 overflow-auto p-6 markdown-body"
        dangerouslySetInnerHTML={{ __html: renderedContent }}
      />
    </div>
  );
};
