import React, { useState } from 'react';

interface DocumentUploaderProps {
    onAddDocument: (doc: {
        title: string;
        type: 'webpage' | 'youtube' | 'pdf';
        url: string;
        content: string;
    }) => void;
}

export function DocumentUploader({ onAddDocument }: DocumentUploaderProps) {
    const [activeTab, setActiveTab] = useState<'url' | 'youtube' | 'pdf'>('url');
    const [url, setUrl] = useState('');
    const [youtubeUrl, setYoutubeUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAddWebpage = async () => {
        if (!url.trim()) {
            setError('Please enter a URL');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // In production, use a real web scraper service
            // For now, we'll fetch and extract text
            const response = await fetch(`/api/scrape?url=${encodeURIComponent(url)}`);

            if (!response.ok) {
                throw new Error('Failed to fetch webpage');
            }

            const data = await response.json();

            onAddDocument({
                title: data.title || new URL(url).hostname,
                type: 'webpage',
                url: url,
                content: data.content,
            });

            setUrl('');
        } catch (err) {
            setError(`Error: ${String(err)}`);
        } finally {
            setLoading(false);
        }
    };

    const handleAddYoutube = async () => {
        if (!youtubeUrl.trim()) {
            setError('Please enter a YouTube URL');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Extract video ID from URL
            const videoId = extractYoutubeId(youtubeUrl);
            if (!videoId) {
                throw new Error('Invalid YouTube URL');
            }

            // In production, use YouTube API to get transcripts
            const response = await fetch(`/api/youtube-transcript?videoId=${videoId}`);

            if (!response.ok) {
                throw new Error('Failed to fetch YouTube transcript');
            }

            const data = await response.json();

            onAddDocument({
                title: data.title || 'YouTube Video',
                type: 'youtube',
                url: youtubeUrl,
                content: data.transcript,
            });

            setYoutubeUrl('');
        } catch (err) {
            setError(`Error: ${String(err)}`);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        setError('');

        try {
            // In production, use a PDF parser like PDF.js
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/parse-pdf', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Failed to parse PDF');
            }

            const data = await response.json();

            onAddDocument({
                title: file.name.replace('.pdf', ''),
                type: 'pdf',
                url: `file://${file.name}`,
                content: data.content,
            });
        } catch (err) {
            setError(`Error: ${String(err)}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="document-uploader">
            <h3>📄 Add Content</h3>

            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'url' ? 'active' : ''}`}
                    onClick={() => setActiveTab('url')}
                >
                    🌐 URL
                </button>
                <button
                    className={`tab ${activeTab === 'youtube' ? 'active' : ''}`}
                    onClick={() => setActiveTab('youtube')}
                >
                    ▶️ YouTube
                </button>
                <button
                    className={`tab ${activeTab === 'pdf' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pdf')}
                >
                    📑 PDF
                </button>
            </div>

            {error && <div className="error-msg">{error}</div>}

            <div className="tab-content">
                {activeTab === 'url' && (
                    <div>
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://example.com"
                            disabled={loading}
                        />
                        <button onClick={handleAddWebpage} disabled={loading}>
                            {loading ? 'Loading...' : 'Add Webpage'}
                        </button>
                    </div>
                )}

                {activeTab === 'youtube' && (
                    <div>
                        <input
                            type="url"
                            value={youtubeUrl}
                            onChange={(e) => setYoutubeUrl(e.target.value)}
                            placeholder="https://youtube.com/watch?v=..."
                            disabled={loading}
                        />
                        <button onClick={handleAddYoutube} disabled={loading}>
                            {loading ? 'Loading...' : 'Add Video'}
                        </button>
                    </div>
                )}

                {activeTab === 'pdf' && (
                    <div>
                        <label className="file-input">
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileUpload}
                                disabled={loading}
                            />
                            <span>{loading ? 'Uploading...' : 'Choose PDF'}</span>
                        </label>
                    </div>
                )}
            </div>
        </div>
    );
}

function extractYoutubeId(url: string): string | null {
    const patterns = [
        /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([^&]+)/,
        /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([^?]+)/,
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }

    return null;
}
