# Testing & QA Guide

## Unit Testing

### Backend Tests
```bash
cd backend
npm install --save-dev jest @types/jest ts-jest
npm test
```

### Example Test
```typescript
// contentProcessor.test.ts
import { chunkText, getRelevanceScore } from './contentProcessor';

describe('Content Processing', () => {
  test('chunks text correctly', () => {
    const text = 'a'.repeat(1000);
    const chunks = chunkText(text, 500);
    expect(chunks.length).toBeGreaterThan(1);
  });

  test('calculates relevance', () => {
    const score = getRelevanceScore('hello world', 'hello');
    expect(score).toBeGreaterThan(0);
  });
});
```

## Integration Testing

### API Testing with cURL
```bash
# Test /api/ask
curl -X POST http://localhost:3001/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"What is AI?","pageContent":{"title":"Test","url":"test.com","text":"AI is..."}}'

# Test /api/health
curl http://localhost:3001/api/health
```

### Browser Testing
```bash
# Test website locally
npm run dev --prefix website

# Test extension
# 1. Load from extensions panel
# 2. Visit a website
# 3. Open extension panel
# 4. Test Q&A
```

## E2E Testing

### Cypress Setup
```bash
npm install --save-dev cypress
npx cypress open
```

### Example E2E Test
```typescript
describe('Website Tests', () => {
  it('uploads and asks question', () => {
    cy.visit('http://localhost:5173');
    cy.contains('Add Content').click();
    cy.get('input[placeholder*="https"]').type('https://example.com');
    cy.contains('Add Webpage').click();
    cy.get('input[placeholder*="Ask"]').type('What is this?');
    cy.contains('→').click();
    cy.contains('Based on').should('be.visible');
  });
});
```

## Manual Testing Checklist

### Extension
- [ ] Sidebar opens on any webpage
- [ ] Can ask a question
- [ ] Receives AI response
- [ ] Shows sources
- [ ] Chat history persists
- [ ] Clear chat button works
- [ ] Works on multiple tabs
- [ ] Error handling works

### Backend
- [ ] `/health` endpoint responds
- [ ] `/api/ask` processes questions
- [ ] `/api/batch-ask` handles multiple docs
- [ ] Error responses are formatted
- [ ] CORS headers are correct
- [ ] Rate limiting works (if implemented)

### Website
- [ ] Add webpage URL
- [ ] Add YouTube video
- [ ] Upload PDF
- [ ] Ask questions
- [ ] See responses
- [ ] Switch documents
- [ ] Remove documents
- [ ] Responsive on mobile

## Performance Testing

### Load Testing
```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:3001/api/health

# Using WRK
wrk -t4 -c100 -d30s http://localhost:3001/api/health
```

### Response Time
```bash
# Time a request
time curl -X POST http://localhost:3001/api/ask ...
```

### Token Usage
Monitor in backend logs:
```
[/api/ask] Tokens used: 250
```

## Security Testing

### SQL Injection (if DB added)
- [ ] Test with malicious input
- [ ] Verify parameterized queries

### XSS Prevention
- [ ] Test HTML injection
- [ ] Verify escaped output

### CORS
- [ ] Test from different origins
- [ ] Verify CORS headers

### Rate Limiting
- [ ] Send rapid requests
- [ ] Verify rate limit response

## Browser Compatibility

| Browser | Extension | Website |
|---------|-----------|---------|
| Chrome | ✅ yes | ✅ yes |
| Edge | ✅ yes | ✅ yes |
| Firefox | ⚠️ needs manifest | ✅ yes |
| Safari | ⚠️ needs manifest | ✅ yes |

## Accessibility Testing

### WCAG 2.1 AA Compliance
- [ ] Keyboard navigation works
- [ ] Color contrast is sufficient (4.5:1)
- [ ] Focus indicators visible
- [ ] Alt text for images
- [ ] ARIA labels where needed

## Test Results Template

```markdown
## Test Session: [DATE]

### Backend
- `/health`: ✅ 200ms
- `/api/ask`: ✅ 2.5s
- `/api/batch-ask`: ✅ 3.1s
- Error handling: ✅

### Website
- Load time: ✅ 1.2s
- Upload: ✅ Works
- Chat: ✅ Responsive
- Mobile: ✅ Responsive

### Extension
- Content extraction: ✅
- Q&A: ✅
- Chat history: ✅
- Sources: ✅

### Issues Found
- [ ] None

### Performance
- API response: 2-3s (normal)
- Token usage: 200-300 (normal)
- Bundle size: ✅ <250KB

### Approved for: [ENVIRONMENT]
```

## Continuous Testing Setup

### GitHub Actions
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npm test
      - run: npm run build
```

## Regression Testing

Test these after any code change:
1. Page content extraction
2. Question answering
3. Chat history persistence
4. Source attribution
5. Error handling
6. API responses
7. Website layout
8. Extension functionality

## Reporting Bugs

**Template**:
```
Title: Brief description

Steps to reproduce:
1. ...
2. ...
3. ...

Expected: What should happen
Actual: What actually happened

Browser/Environment: Chrome 120, Ubuntu 22.04
```

---

**Status**: Testing infrastructure ready for implementation.
