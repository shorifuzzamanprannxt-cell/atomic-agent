declare module "pdfkit" {
  import { EventEmitter } from "node:events";

  class PDFDocument extends EventEmitter {
    constructor(options?: { autoFirstPage?: boolean });
    addPage(): this;
    fontSize(size: number): this;
    text(text: string): this;
    end(): void;
  }

  export default PDFDocument;
}
