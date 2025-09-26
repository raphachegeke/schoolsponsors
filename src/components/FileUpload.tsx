'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  File, 
  Image as ImageIcon, 
  X, 
  CheckCircle,
  AlertCircle,
  FileText,
  Download
} from 'lucide-react';

interface FileUploadProps {
  type: 'profile' | 'document';
  onUploadSuccess?: (fileUrl: string, fileInfo: any) => void;
  onUploadError?: (error: string) => void;
  currentFile?: {
    url: string;
    name: string;
    type: string;
    size: number;
  };
  maxSize?: number; // in MB
  acceptedTypes?: string[];
  title?: string;
  description?: string;
}

export default function FileUpload({
  type,
  onUploadSuccess,
  onUploadError,
  currentFile,
  maxSize = 5,
  acceptedTypes,
  title,
  description,
}: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const defaultAcceptedTypes = type === 'profile' 
    ? ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    : ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

  const finalAcceptedTypes = acceptedTypes || defaultAcceptedTypes;

  const defaultTitle = type === 'profile' ? 'Profile Picture' : 'Document Upload';
  const defaultDescription = type === 'profile' 
    ? 'Upload a profile picture (JPG, PNG, GIF, or WebP)'
    : 'Upload a document (PDF, DOC, DOCX, or images)';

  const handleFileSelect = async (file: File) => {
    // Validate file type
    if (!finalAcceptedTypes.includes(file.type)) {
      setError(`Invalid file type. Allowed types: ${finalAcceptedTypes.join(', ')}`);
      return;
    }

    // Validate file size
    const maxSizeBytes = maxSize * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File size exceeds ${maxSize}MB limit`);
      return;
    }

    setError('');
    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      const token = localStorage.getItem('token');
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const data = await response.json();

      if (response.ok) {
        onUploadSuccess?.(data.fileUrl, {
          fileName: data.fileName,
          fileType: data.fileType,
          fileSize: data.fileSize,
        });
      } else {
        setError(data.error || 'Upload failed');
        onUploadError?.(data.error || 'Upload failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
      onUploadError?.('Network error. Please try again.');
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const removeFile = () => {
    // This would typically call an API to delete the file
    // For now, we'll just let the parent component handle it
    onUploadSuccess?.('', {});
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) {
      return <ImageIcon className="h-8 w-8 text-blue-500" />;
    } else if (fileType === 'application/pdf') {
      return <FileText className="h-8 w-8 text-red-500" />;
    } else {
      return <File className="h-8 w-8 text-gray-500" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Upload className="h-5 w-5" />
          <span>{title || defaultTitle}</span>
        </CardTitle>
        <CardDescription>
          {description || defaultDescription}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current File Display */}
        {currentFile?.url && (
          <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
            <div className="flex items-center space-x-3">
              {getFileIcon(currentFile.type)}
              <div>
                <p className="font-medium text-sm">{currentFile.name}</p>
                <p className="text-xs text-gray-500">
                  {formatFileSize(currentFile.size)} • {currentFile.type}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" asChild>
                <a href={currentFile.url} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="sm" onClick={removeFile}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Upload Area */}
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? 'border-blue-400 bg-blue-50'
              : isUploading
              ? 'border-gray-300 bg-gray-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={finalAcceptedTypes.join(',')}
            onChange={handleFileInputChange}
            className="hidden"
            disabled={isUploading}
          />

          {isUploading ? (
            <div className="space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <div>
                <p className="text-sm font-medium">Uploading...</p>
                <Progress value={uploadProgress} className="w-64 mx-auto mt-2" />
                <p className="text-xs text-gray-500 mt-1">{uploadProgress}%</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Upload className="h-12 w-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-lg font-medium">Drop your file here</p>
                <p className="text-sm text-gray-500">or click to browse</p>
              </div>
              <Button onClick={openFileDialog} disabled={isUploading}>
                Choose File
              </Button>
              <div className="text-xs text-gray-500">
                <p>Maximum file size: {maxSize}MB</p>
                <p>Accepted formats: {finalAcceptedTypes.map(type => type.split('/')[1].toUpperCase()).join(', ')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span className="text-sm text-red-700">{error}</span>
          </div>
        )}

        {/* Success Message */}
        {!isUploading && !error && currentFile?.url && (
          <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-sm text-green-700">File uploaded successfully!</span>
          </div>
        )}

        {/* File Type Badges */}
        <div className="flex flex-wrap gap-2">
          {finalAcceptedTypes.map((fileType) => (
            <Badge key={fileType} variant="outline" className="text-xs">
              {fileType.split('/')[1].toUpperCase()}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}