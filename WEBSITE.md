# 🌐 AI Knowledge Layer - Website Guide

## 📖 Website Overview

A full-featured learning platform where users can:
- Upload multiple webpages, YouTube videos, and PDFs
- Ask questions and explore content interactively
- Get AI-powered summaries and analysis
- Compare information across multiple documents

## 🏠 Pages & Components

### Main Layout

```
┌─────────────────────────────────────────────┐
│          AI Knowledge Layer Header           │
├──────────┬──────────────────────────────────┤
│          │                                  │
│ Sidebar  │      Main Chat Interface         │
│          │                                  │
│ • Upload │  ───────────────────────────    │
│ • Docs   │  [Chat messages]                │
│          │  ───────────────────────────    │
│          │  [Input box + send button]      │
├──────────┴──────────────────────────────────┤
│   💡 Install Extension CTA                  │
└─────────────────────────────────────────────┘
```

## 🔧 Components

### 1. **DocumentUploader**
Tabs for adding content:
- 🌐 **URL**: Fetch webpage content
- ▶️ **YouTube**: Extract video transcripts
- 📑 **PDF**: Upload and parse PDFs

```tsx
<DocumentUploader onAddDocument={handleAddDocument} />
```

### 2. **DocumentList**
Shows all uploaded documents with:
- Document title and icon
- Selection highlight
- Quick remove button

```tsx
<DocumentList
  documents={documents}
  activeId={activeDocId}
  onSelect={setActiveDocId}
  onRemove={handleRemoveDocument}
/>
```

### 3. **ChatInterface**
Interactive chat with:
- Message display (user/assistant)
- Smart suggestions
- Loading states
- Input field

```tsx
<ChatInterface
  documents={documents}
  messages={messages}
  loading={loading}
  onSendMessage={handleSendMessage}
/>
```

## 📱 Features

### Content Management
- ✅ Add unlimited documents
- ✅ Switch between active documents
- ✅ Remove documents individually
- ✅ View document counts

### Smart Questions
Pre-filled suggestions:
- 📝 **Summarize** - Get key points
- 💡 **Key Concepts** - Extract main ideas
- 🔀 **Compare** - Compare across docs

### Multi-Document Analysis
Ask questions about all documents at once:
- Searches across all content
- Returns contextual answers
- Shows relevant sources

## 🔌 API Integration

The website calls the backend `batch-ask` endpoint:

```typescript
POST /api/batch-ask
{
  questions: [userMessage],
  contentItems: documents.map(doc => ({
    title: doc.title,
    text: doc.content,
    url: doc.url
  }))
}
```

## 🎨 Styling

Built with **Tailwind CSS** via utility classes in `App.css`:

- **Colors**: Gradient primary (#6366f1) to secondary (#ec4899)
- **Spacing**: Rem-based, 0.5rem grid
- **Breakpoints**: Responsive at 768px (mobile)
- **Accessibility**: Proper contrast ratios, focus states

### Key CSS Classes

| Class | Purpose |
|-------|---------|
| `.sidebar` | Left navigation panel |
| `.document-uploader` | Content upload area |
| `.document-list` | Document selector |
| `.chat-interface` | Main chat area |
| `.messages` | Chat message container |
| `.extension-cta` | Bottom banner |

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd website
npm install
```

### 2. Start dev server
```bash
npm run dev
# Opens at http://localhost:5173
```

### 3. Build for production
```bash
npm run build
# Output in dist/
```

## 📡 Data Flow

```
User Input
    ↓
DocumentUploader / ChatInterface
    ↓
Store in State (React)
    ↓
Send to Backend API
    ↓
receive Answer + Sources
    ↓
Update Messages State
    ↓
Render in ChatInterface
```

## 💡 Key States

```typescript
interface AppState {
  documents: Document[];        // All uploaded docs
  activeDocId: string | null;   // Currently selected
  messages: ChatMessage[];      // Chat history
  loading: boolean;             // API call state
}
```

## 🎯 Future Features

- [ ] **Document Search** - Full-text search within docs
- [ ] **Custom Queries** - Save frequently asked questions
- [ ] **Export Options** - Download chat as PDF/Word
- [ ] **Real-time Collab** - Share documents with team
- [ ] **OCR for Images** - Extract text from image files
- [ ] **Smart Summaries** - Auto-generate summaries
- [ ] **Integration with Drive** - Google Drive/OneDrive imports

## 🔐 Security

- ✅ Client-side state management (no sensitive data)
- ✅ HTTPS-only enforcement (in production)
- ✅ No authentication needed (public tool)
- ⚠️ **TODO**: Rate limiting on file uploads
- ⚠️ **TODO**: Virus scanning for uploaded PDFs

## 📊 Performance

- **Bundle Size**: ~250KB (main app)
- **Initial Load**: ~1.5s (on 4G)
- **Chat Response**: 2-5s (average, LLM dependent)
- **File Upload Size**: Max 50MB

### Optimizations
- Code splitting via Vite
- Lazy loading for heavy components
- Memoization for expensive renders
- Request debouncing for auto-save

## 🧪 Testing

### Manual Testing Checklist

- [ ] Add webpage URL
- [ ] Add YouTube video
- [ ] Upload PDF file
- [ ] Ask multi-document question
- [ ] Check response with sources
- [ ] Remove document
- [ ] Clear chat
- [ ] Responsive on mobile
- [ ] Error handling (invalid URLs)

## 📦 Dependencies

### Core
- `react` - UI framework
- `react-router-dom` - Routing
- `axios` - HTTP client

### Build
- `vite` - Build tool
- `typescript` - Type safety
- `tailwindcss` - Styling

## 🔗 Related Documentation

- [Main README](./README.md) - Project overview
- [Backend Guide](./BACKEND.md) - API reference
- [Extension Guide](./EXTENSION.md) - Extension development

---

**Status**: Ready for MVP with core features complete.
