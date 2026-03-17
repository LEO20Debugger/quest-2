# PDF Merger Service - NestJS

A simple and efficient PDF merging service built with NestJS and pdf-lib.

## Features

- ✅ Merge multiple PDF files into a single document
- ✅ Get information about PDF files (page count, title)
- ✅ RESTful API endpoints
- ✅ File upload validation
- ✅ Error handling and validation
- ✅ Sample PDF generation for testing

## Requirements

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Usage

### 1. Start the Development Server

```bash
npm run start:dev
```

The service will be available at `http://localhost:3000`

### 2. Create Sample PDFs for Testing

```bash
npm run create-samples
```

This creates:
- `document-a-10pages.pdf` (10 pages)
- `document-b-3pages.pdf` (3 pages)

### 3. Test the PDF Merger

```bash
npm run test-merge
```

This will test both endpoints and create a merged PDF file.

## API Endpoints

### GET /pdf-merger
Get service information and available endpoints.

### POST /pdf-merger/info
Get information about uploaded PDF files.

**Request:**
- Content-Type: `multipart/form-data`
- Field name: `pdfs` (multiple files)

**Response:**
```json
{
  "files": [
    {
      "filename": "document-a-10pages.pdf",
      "size": 12345,
      "pageCount": 10,
      "title": "Document Title"
    }
  ],
  "totalFiles": 2,
  "totalPages": 13,
  "message": "Ready to merge 2 PDF files with 13 total pages"
}
```

### POST /pdf-merger/merge
Merge multiple PDF files into a single document.

**Request:**
- Content-Type: `multipart/form-data`
- Field name: `pdfs` (multiple files, minimum 2)

**Response:**
- Content-Type: `application/pdf`
- Downloads the merged PDF file

## Testing with cURL

### Get PDF Info
```bash
curl -X POST \
  -F "pdfs=@sample-pdfs/document-a-10pages.pdf" \
  -F "pdfs=@sample-pdfs/document-b-3pages.pdf" \
  http://localhost:3000/pdf-merger/info
```

### Merge PDFs
```bash
curl -X POST \
  -F "pdfs=@sample-pdfs/document-a-10pages.pdf" \
  -F "pdfs=@sample-pdfs/document-b-3pages.pdf" \
  -o merged-result.pdf \
  http://localhost:3000/pdf-merger/merge
```

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts          # Root module
└── pdf-merger/
    ├── pdf-merger.module.ts      # PDF merger module
    ├── pdf-merger.controller.ts  # REST API endpoints
    ├── pdf-merger.service.ts     # PDF merging logic
    └── create-sample-pdfs.ts     # Sample PDF generator
```

## Technologies Used

- **NestJS**: Progressive Node.js framework
- **pdf-lib**: PDF manipulation library
- **Multer**: File upload middleware
- **TypeScript**: Type-safe JavaScript

## Error Handling

The service includes comprehensive error handling for:
- Invalid file types (non-PDF files)
- Insufficient number of files
- Corrupted PDF files
- File processing errors

## Performance Considerations

- Uses streaming for file uploads
- Efficient memory usage with Buffer handling
- Optimized PDF processing with pdf-lib
- Proper error boundaries to prevent crashes

## License

MIT License