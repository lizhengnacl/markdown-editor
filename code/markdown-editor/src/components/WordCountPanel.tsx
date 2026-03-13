import React, { useMemo } from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, Button, Card, CardBody } from '@heroui/react';
import { useEditor } from '../context/EditorContext';

interface WordCountPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WordCountPanel: React.FC<WordCountPanelProps> = ({ isOpen, onClose }) => {
  const { content } = useEditor();

  const stats = useMemo(() => {
    const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length;
    const englishWords = content.split(/\s+/).filter(word => word.length > 0 && !/[\u4e00-\u9fa5]/.test(word)).length;
    const totalChars = content.length;
    const charsNoSpace = content.replace(/\s/g, '').length;
    const lines = content.split('\n').length;
    const paragraphs = content.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
    const readingTime = Math.ceil((chineseChars / 300) + (englishWords / 200));

    return {
      chineseChars,
      englishWords,
      totalChars,
      charsNoSpace,
      lines,
      paragraphs,
      readingTime
    };
  }, [content]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalContent>
        {(onCloseModal) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">字数统计</h2>
            </ModalHeader>
            <ModalBody>
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-indigo-600">{stats.chineseChars}</div>
                    <div className="text-sm text-gray-500">中文字数</div>
                  </CardBody>
                </Card>
                <Card>
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-indigo-600">{stats.englishWords}</div>
                    <div className="text-sm text-gray-500">英文单词</div>
                  </CardBody>
                </Card>
                <Card>
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-indigo-600">{stats.totalChars}</div>
                    <div className="text-sm text-gray-500">字符数（含空格）</div>
                  </CardBody>
                </Card>
                <Card>
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-indigo-600">{stats.charsNoSpace}</div>
                    <div className="text-sm text-gray-500">字符数（不含空格）</div>
                  </CardBody>
                </Card>
                <Card>
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-indigo-600">{stats.lines}</div>
                    <div className="text-sm text-gray-500">行数</div>
                  </CardBody>
                </Card>
                <Card>
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-indigo-600">{stats.paragraphs}</div>
                    <div className="text-sm text-gray-500">段落数</div>
                  </CardBody>
                </Card>
                <Card className="col-span-2">
                  <CardBody className="text-center py-4">
                    <div className="text-2xl font-bold text-emerald-600">{stats.readingTime} 分钟</div>
                    <div className="text-sm text-gray-500">预计阅读时间</div>
                  </CardBody>
                </Card>
              </div>
              <div className="flex justify-end mt-6">
                <Button color="primary" onPress={onCloseModal}>
                  关闭
                </Button>
              </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
